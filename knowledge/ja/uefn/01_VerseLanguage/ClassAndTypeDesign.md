# クラス・型の設計（castable キー、concrete、テンプレートメソッド、継承の制約）

> 要約: 文字列のキーで打ち間違いに気づけない、`@editable`に型を置けない、標準componentの数値を継承で変えられない、というときのクラス設計を紹介します。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（項目ごとの内訳は「確認したこと」。節 9 は公式ドキュメントと未検証の項目が混在する）

## つまずきやすいところ

キーを文字列にすると、綴りを間違えても実行するまで分かりません。かといって型で指定しようとしても、`@editable`は`castable_subtype(...)`を受け付けず、3604になります。型パラメータを2つ取る汎用のタグ検索関数が、3509になったこともあります。

標準の機能にも落とし穴があります。entitlementやentitlement_offerの派生は、`<concrete>`でないと`@editable`やAPIに渡せません。また、武器のトレース系など一部のFortnite標準componentは、`class<internal>`で値が`var<private>`なので、`<override>`で既定値を変えられません。

## 設計の型

基底のcomponentは`<abstract><final_super>`にして流れを持たせ、派生はprotectedの穴埋めだけにする、というのが土台の考え方です。

### 1. キーは`<abstract><castable>`クラス、@editableはconcrete_subtype

```verse
# 断片
route_key := class<abstract><castable>:
no_route_key := class<concrete>(route_key):   # 何にも一致しないプレースホルダ（既定値用）

router_component := class<final_super>(component):
    @editable
    Key:concrete_subtype(route_key) = no_route_key

    Matches(Incoming:route_key)<decides><transacts>:void =
        Key[Incoming]                          # キャストで一致判定（フィールド Key を使うのでクラスの中に置く）
```

`@editable`のKeyにはconcrete_subtypeを使って、エディタでクラスを選んでもらいます。届いたキーは`Key[Incoming]`とキャストして、一致するかを調べます。クラス名で区別するので、打ち間違いはビルドの時点で分かります。

### 2. 型パラメータは最小にし、具象型へのキャストは呼び出し側で

汎用関数がタグの型と具象デバイスの型の2つを取ると、3509になります。汎用側は基底型を返すだけにして、`my_device[Found]`のキャストは呼び出し側でしてあげましょう。

### 3. テンプレートメソッド: 基底が流れ、派生はprotectedの穴埋め

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 基底: 流れ（ループと待ち）だけを持ち、作り方と置き方は派生に任せる
spawner_component<public> := class<abstract><final_super>(component):
    @editable
    Interval<public>:float = 5.0

    # 派生が埋める穴（protected）
    CreateSpawned<protected>()<transacts>:entity
    PlaceSpawned<protected>(Spawned:entity):void

    # シミュレーションが始まるとエンジンが呼ぶ
    OnSimulate<override>()<suspends>:void =
        loop:
            Spawned := CreateSpawned()
            PlaceSpawned(Spawned)
            Sleep(Interval)

# 派生: 穴だけを埋める。エンティティに付けて置く
child_spawner_component<public> := class<final_super>(spawner_component):
    CreateSpawned<override>()<transacts>:entity =
        entity{}

    PlaceSpawned<override>(Spawned:entity):void =
        Entity.AddEntities(array{Spawned})
```

spawner_componentは「作って、置いて、待つ」という流れだけを持っています。何を作ってどこに置くかは、派生のchild_spawner_componentがprotectedの関数を埋めて決めます。

ライフサイクルやイベント購読、後片付けは基底に集めておくと、派生で書き忘れることがなくなります。具象クラスにも`<final_super>`を付けることが多いです。ちなみに、基底の`@editable`の既定値は派生で`<override>`できるので、入力アクションだけ差し替えて別のアイテムを作る、といった使い方もできます。

### 4. 引数クラスの継承とダウンキャストでAPIを共通化

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }

# 引数クラス。追加の情報は派生クラスで足す
begin_args<public> := class:
    Player<public>:agent

begin_with_companion_args<public> := class(begin_args):
    Companion<public>:agent

# 開始を受ける class。開始を知らせる側が OnBegin に引数オブジェクトを渡す
stage_starter<public> := class:
    OnBegin<public>(Args:begin_args):void =
        # 受け側でダウンキャストする（ダウンキャストに <castable> は要らない）
        if (WithCompanion := begin_with_companion_args[Args]):
            Print("同行者つきで開始")
        else:
            Print("1 人で開始")

    # 呼ぶ側: 共通の入口に派生の引数をそのまま渡せる
    StartPair<public>(Player:agent, Companion:agent):void =
        OnBegin(begin_with_companion_args{Player := Player, Companion := Companion})
```

`begin_args{Player}`を基底にして、`begin_with_companion_args{Companion}`のように情報を足した派生を作ります。受け口はOnBeginの1つだけで、同行者がいるときは派生の引数クラスを渡します。受け側は`begin_with_companion_args[Args]`とキャストして、場合分けします。

同じ考え方で、報酬などは抽象componentをFindDescendantComponentsで集めて呼ぶようにすると、componentを付けるだけで組み合わせられます。

### 5. interfaceをmixinとして使う

interfaceには、初期値付きのフィールド（event）とデフォルト実装を持たせられます（[CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)）。`runnable.Run()`に`Sleep(Inf)`のデフォルトを持たせる、といった使い方もあります。

### 6. 標準componentの値は公開Setterで実行時に書く

継承で既定値を変えられない標準componentは、`SetDamage()`などの公開Setterを実行時に呼びます。発射体系のように継承できるものでも、継承元の既定値はVerseでは変えられないので、prefab側で設定してください。

v43では、組み込みエンティティクラスの`<final>`が外れました。pistol_template / assault_rifle_template / sub_machine_gun_template / shotgun_template / held_item_templateが対象です。`class<concrete><final>(entity)`から`class<concrete>(entity)`に変わりました。projectile_templateは`<internal>`も外れています。Items（約300）とWeapons（約1100）の個別のentityクラスからも`<final>`が外れています。

そのため、Verseで継承してAddEntitiesできます。`class<concrete>(held_item_template)`の派生を作って出してみると、約10個のcomponentが自動で付きます。item_componentとfort_item_owner_pose_modifier_componentもその中に入っています。

ただし、継承元によって中身が違います。アサルトライフルの個別の武器クラスを継承して出すと、componentは7個（item_componentあり）、子entityは0個でした。fort_weapon_componentもfort_trace_weapon_componentもありません。一方、pistol_templateにはfort_trace_weapon_componentがあります。武器として使う場合は、出したあとに`GetComponent[fort_trace_weapon_component]`が取れるかを確かめてください。

「テンプレートから作ったプレハブを親クラスにキャストできる」という点は、まだ試していません。

Verseだけで「テンプレート」を作ることもできます。`*_template`もエディタのプレハブも、正体はentityを継承したクラスです（プレハブはAssets.digest.verseに生成されます）。`my_item := class<concrete>(held_item_template)`と継承して、`my_item{...}`と書けば、毎回新しいインスタンスができます。コピーなので、クラスの既定値を実行時に書き換える方法はありません。

componentは、生成したあとにAddComponentsで足してあげます（`<transacts>`の中では呼べません）。

クラスハンドル（`concrete_subtype(entity)`）を関数の引数で受けて`T{}`と書くと、エディタのビルドでV3545になります。クラスのフィールドに持つ書き方は、[RuntimeEntityConstruction](../02_SceneGraphDesign/RuntimeEntityConstruction.md)の2にあります。引数で雛形を渡したい場合は、生成関数を持つクラスを渡してください。`fort_ability_projectile_point{Projectile := my_projectile}`のように、ネイティブがハンドルから生成する所には、Verseの派生クラスも渡せます。ネイティブ側がVerseで足したcomponentまで含めて生成するかや、派生をアイテムとして配れるかは、まだ確認していません。

### 7. 実行時に生成するcomponentの置き場所

別のシステムから実行時に`xxx_component{}`で作りたいクラスは、外から見えるモジュールに置いてください。エディタ配置用（`@editable`あり）と実行時生成用（`@editable`なし）に分けて、本体の処理は共有の拡張関数に切り出すのがオススメです。

### 8. entitlement系は`<concrete>`必須、基底型を渡さない

```verse
# 断片
coin_entitlement := class<concrete>(entitlement):
    Consumable<override>:logic = true
```

このように`<concrete>`を付けて、具象型で定義します。基底のentitlement型をGetPurchasedEntitlementsに渡すと、永久に返ってこないので気を付けてください。

### 9. キャストと型の値の規則

すべてのクラスとinterfaceは、`derived[X]`でダウンキャストできます（失敗する可能性があります）。これに`<castable>`は要りません。必要になるのは、`castable_subtype(t)`のように型を値として受け取ってキャストするときだけです。1のroute_keyに付けているのも、型の値Keyでキャストするためです。`<castable>`はサブクラスに引き継がれ、公開後は付け外しできません。

クラスの型を値として持つ型は4種類あります。

| 型 | 持てるもの |
|---|---|
| `type` | 何でも |
| `subtype(c)` | cの派生 |
| `castable_subtype(c)` | キャストできる派生（基底は`<castable>`） |
| `castable_concrete_subtype(c)` | キャストできて、concreteな派生 |

エディタで選ばせる場合はconcrete系、実行時の型の判定にはcastable系、という使い分けになります（UEFNではまだ確認していません）。

型引数を取るclass / interface / struct（`holder(t:type) := class:`）も定義できます。interface1(int)とinterface1(float)は別の型です。型引数を取らない型に渡すとエラーになります。この型引数の話も、まだ確認していません。

丸括弧の`T(x)`はアップキャスト専用で、ダウンキャストに使うとエラーです。`T[x]`が使えるのはクラスとinterfaceだけで、int・struct・配列には使えません。`container(string)[X]`のようなパラメトリック型はキャスト先にできず、`class<castable>`をパラメトリックにすることもできません。必要なら`int_container := class<castable>(container(int))`のような具体的なサブクラスを作りましょう。

`concrete_subtype`や`castable_concrete_subtype`で持った型から`T{}`で生成できるのは、その型がクラスのフィールドにあるときだけです。引数で受けた型に書くと「is not a macro」になります。作れるのは既定値のままのものだけで、`T{Health := 150}`のような指定はできません。abstractクラスはconcrete_subtypeに入れられず、`subtype([]int)`のような複合型はエイリアスを付けてから使います。

型パラメータまわりの決まりは次の通りです。

- 制約付きの型パラメータを持つクラスを引数に取る関数は、where句にも同じ制約を書きます（`where t:subtype(comparable)`。緩いと3509）。1つの型パラメータに複数の制約は付けられません。
- 関数の型パラメータは、引数から推論できる必要があります（`F(where t:type)`は不可）。
- 変性は型パラメータの使われ方で決まります。戻り値だけなら共変、引数だけなら反変、両方なら不変です。`var X:t`を持つクラスはtについて不変になり、パラメトリック関数から返せません。
- 再帰は、同じ型パラメータでの自己参照（`?list_node(t)`）だけができます。

override・super・final・uniqueの決まりは[InheritanceAndOverride](InheritanceAndOverride.md)、初期化は[ClassInitialization](ClassInitialization.md)にあります。

## やってしまいがちな書き方

文字列IDでイベントを振り分ける、`@editable Key:castable_subtype(...)`と書く、標準componentを継承して`<override>`で性能を変えようとする、の3つは避けましょう。1と6の方法で置き換えられます。

## 確認したこと
- 確認済み（v43.00）: 節6の、held_item_templateの派生をVerseで作って出せること、componentの数と中身の違い、pistol_templateのfort_trace_weapon_component。
- 節6の`<final>`が外れたことは、v43のdigestで確認しています。
- 片側だけ確認（v43.00）: Verseだけでテンプレートを作る話。型チェックはv43.00のdigestで確認し、held_item_templateの派生の生成は実機で確認しています。`T{}`のV3545が節9の「is not a macro」と同じ原因かは確認していません。
- 未検証: 節6の、親クラスへのキャスト（v43.00時点）、ネイティブ側の生成にVerseで足したcomponentが含まれるか、派生をアイテムとして配れるか。
- 節9は公式ドキュメントが元です。そのうち、エディタ用と実行時用の型の使い分け、型引数を取る型の定義は未検証です。

## 関連
- [InheritanceAndOverride.md](InheritanceAndOverride.md)
- [ClassInitialization.md](ClassInitialization.md)
- [CustomEventsAndAwaitLoops.md](CustomEventsAndAwaitLoops.md)
