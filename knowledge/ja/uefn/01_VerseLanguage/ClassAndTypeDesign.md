# クラス・型の設計（castable キー、concrete、テンプレートメソッド、継承の制約）

> 要約: キーやルーティングは文字列でなく `<castable>` クラスで行い、`@editable` では `concrete_subtype` を使う。基底 component は `<abstract><final_super>` で流れを持ち、派生は protected の穴埋めだけ。Fortnite 標準 component の多くは継承で既定値を変えられない。クラス階層や型パラメータを設計するときに参照する。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（項目ごとに印を付けた。節 9 は公式ドキュメントと未検証の項目が混在する）

## 問題 / 背景
- 文字列キーは綴りミスが実行時まで分からない。
- `@editable` は `castable_subtype(...)` を受け付けない（3604）。
- 型パラメータを2つ取る汎用タグ検索関数が 3509 になった。
- `entitlement` / `entitlement_offer` の派生は `<concrete>` でないと `@editable` や API に渡せない。基底の `entitlement` 型を `GetPurchasedEntitlements` に渡すと永久に返らない。
- 一部の Fortnite 標準 component（武器のトレース系など）は digest 上 `class<internal>` で値が `var<private>`、`<override>` で既定値を変えられない。

## 解決策

### 1. キーは `<abstract><castable>` クラス、@editable は concrete_subtype
```verse
# 断片
route_key := class<abstract><castable>:
no_route_key := class<concrete>(route_key):   # 何にも一致しないプレースホルダ（既定値用）

router_component := class<final_super>(component):
    @editable Key:concrete_subtype(route_key) = no_route_key

    Matches(Incoming:route_key)<decides><transacts>:void =
        Key[Incoming]                          # キャストで一致判定（フィールド Key を使うのでクラスの中に置く）
```
### 2. 型パラメータは最小にし、具象型へのキャストは呼び出し側で
汎用関数がタグ型と具象デバイス型の2つを取ると 3509。汎用側は基底型を返し、`my_device[Found]` のキャストは呼び出し側で行う。

### 3. テンプレートメソッド: 基底が流れ、派生は protected の穴埋め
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
（型チェック済み・v44.00）
- ライフサイクル・イベント購読・後片付けは基底に集約。
- 具象クラスにも `<final_super>` を付けることが多い。
- 基底の `@editable` の既定値は派生で `<override>` できる（例: 入力アクションだけ差し替えて同じ基底から別アイテムを作る）。

### 4. 引数クラスの継承とダウンキャストで API を共通化
`begin_args{Player}` ← `begin_with_companion_args{Companion}` のように引数クラスを継承させ、受け側で `begin_with_companion_args[Args]` とキャストする。報酬などは抽象 component を `FindDescendantComponents` で集めて呼ぶと、component を付けるだけで組み合わせられる。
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
（型チェック済み・v44.00）

### 5. interface を mixin として使う
interface に初期値付きフィールド（`event`）とデフォルト実装を持たせられる（→ [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)）。`runnable.Run()` に `Sleep(Inf)` のデフォルトを持たせる例もある。

### 6. 標準 component の値は公開 Setter で実行時に書く
継承で既定値を変えられない標準 component は、公開の `SetDamage()` 等を実行時に呼ぶ。継承可能なもの（発射体系など）でも、継承元の既定値は Verse で変えられず prefab 側で設定する。
- v43 で組み込みエンティティクラスの `<final>` が外れた（v43 の digest で確認: `pistol_template` / `assault_rifle_template` / `sub_machine_gun_template` / `shotgun_template` / `held_item_template` が `class<concrete><final>(entity)` → `class<concrete>(entity)`、`projectile_template` の `<internal>` も外れた）。`Items`（約 300）・`Weapons`（約 1100）の個別の entity クラスからも `<final>` が外れた（新規追加ではなく既存クラスの変更）。
  - Verse で継承して `AddEntities` できる（確認済み（v43.00））。`class<concrete>(held_item_template)` の派生を作って出すと、`item_component` と `fort_item_owner_pose_modifier_component` を含む約 10 個の component が自動で付いた。
  - ただし継承元によって中身が違う。`Weapons` の個別の武器クラス（アサルトライフルのもの）を継承して出すと component は 7 個（`item_component` あり）で、`fort_weapon_component` / `fort_trace_weapon_component` は自身にも子にも無かった（子 entity 0 個）。`pistol_template` には `fort_trace_weapon_component` がある（確認済み（v43.00））。武器として使う前提なら、出したあとに `GetComponent[fort_trace_weapon_component]` が取れるかを確かめる。
  - リリースノートの「テンプレートから作ったプレハブを親クラスにキャストできる」は、v43.00 時点では試していない（未検証）。
- Verse だけで「テンプレート」を作る（片側だけ確認（v43.00）。型チェックは v43.00 の digest で確認、`held_item_template` の派生の生成は実機で確認）: `*_template` もエディターのプレハブも、正体は `entity` を継承したクラス（プレハブは `Assets.digest.verse` に生成される）。Verse でも `my_item := class<concrete>(held_item_template)` のように継承でき、`my_item{...}` で毎回新しいインスタンスができる（コピー。クラスの既定値を実行時に書き換える手段は無い）。component は生成後に `AddComponents` で足す（`<transacts>` の中では呼べない）。クラスハンドル（`concrete_subtype(entity)`）から Verse で生成することはできない（`T{}` は V3545。節 9 の "is not a macro" と同じ原因かは未確認）ので、雛形を渡したいときは生成関数を持つクラスを渡す。`fort_ability_projectile_point{Projectile := my_projectile}` のように、ネイティブがハンドルから生成する所には Verse の派生クラスも渡せる。ネイティブ側が Verse で足した component を含めて生成するか、Verse の派生をアイテムとして配れるかは未検証。

### 7. 実行時に生成する component の置き場所
別のシステムから実行時に `xxx_component{}` で生成したいクラスは、そのシステムの外から見える場所（アクセス可能なモジュール）に置く。エディター配置用（`@editable` あり）と実行時生成用（`@editable` なし）に分け、本体ロジックは共有の拡張関数に切り出す。

### 8. entitlement 系は `<concrete>` 必須、基底型を渡さない
```verse
# 断片
coin_entitlement := class<concrete>(entitlement):
    Consumable<override>:logic = true
```

### 9. キャストと型の値の規則（公式ドキュメントと未検証の項目が混在。項目ごとの印に従う）
- すべてのクラス・interface は `derived[X]` で失敗し得るダウンキャストができ、これに `<castable>` は要らない。`<castable>` が必要なのは `castable_subtype(t)` のように型を値として受け取ってキャストするときだけ。`<castable>` はサブクラスに引き継がれ、公開後に付け外しできない（1 で `route_key` に付けているのは、型の値 `Key` でキャストするため）。
- クラスの型を値として持つときの型は4種類: `type`（何でも）、`subtype(c)`（c の派生）、`castable_subtype(c)`（キャスト可能な派生。基底は `<castable>`）、`castable_concrete_subtype(c)`（キャスト可能かつ concrete）。エディタで選ばせるなら concrete 系、実行時の型判定に使うなら castable 系（未検証）。
- 型引数を取る class / interface / struct（`holder(t:type) := class:`）を定義でき、`interface1(int)` と `interface1(float)` は別の型（未検証）。型引数を取らない型に渡すとエラーになる。
- 丸括弧の `T(x)` はアップキャスト専用でダウンキャストはエラー。`T[x]` はクラス・interface だけ（int・struct・配列は不可）。パラメトリック型（`container(string)[X]`）はキャスト先にできず、`class<castable>` をパラメトリックにもできない。必要なら `int_container := class<castable>(container(int))` のような具体的なサブクラスを作る。
- `concrete_subtype` / `castable_concrete_subtype` で持った型から `T{}` で生成できるのは、その型がクラスの**フィールド**にあるときだけ（引数で受けた型に `T{}` を書くと "is not a macro"）。生成されるのは既定値だけで、`T{Health := 150}` のようにフィールドは指定できない。abstract クラスは concrete_subtype に入れられない。`subtype([]int)` のような複合型はエイリアスを付けてから使う。
- 制約付きの型パラメータを持つクラスを引数に取る関数は、where 句にも同じ制約を書く（`where t:subtype(comparable)`。緩いと 3509）。1つの型パラメータに複数の制約は付けられない。
- 関数の型パラメータは引数から推論できる必要がある（`F(where t:type)` は不可）。
- パラメトリック型の変性は型パラメータの使われ方で決まる（戻り値だけ → 共変、引数だけ → 反変、両方 → 不変）。`var X:t` を持つクラスは t について不変になり、パラメトリック関数から返せない。再帰は同じ型パラメータでの自己参照（`?list_node(t)`）だけ可。
- override・super・final・unique の規則 → [InheritanceAndOverride](InheritanceAndOverride.md)、初期化 → [ClassInitialization](ClassInitialization.md)。

## アンチパターン
- 文字列 ID でイベントをルーティングする。
- `@editable Key:castable_subtype(...)`。
- 標準 component を継承して `<override>` で性能値を変えようとする。

## 関連
- [InheritanceAndOverride.md](InheritanceAndOverride.md)
- [ClassInitialization.md](ClassInitialization.md)
- [CustomEventsAndAwaitLoops.md](CustomEventsAndAwaitLoops.md)
