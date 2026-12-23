# エフェクト指定子と no_rollback（エラー 3512 の回避）

> 要約: ifの条件で関数を呼んだら、エラー3512「effects that are not allowed by its context」が出て困ったときのページです。巻き戻せない処理（no_rollback）や`<suspends>`をどこで呼べばいいのかと、指定子の付け方を紹介します。v44.10のクライアント側予測`<predicts>`と`dictate:`は9にあります。
> 対象: UEFN v44.10（節 9。ほかは v43.00〜v44.00） ／ 確かさ: 公式ドキュメント（節 1・6・8 はビルドで確認（v43.00〜v43.10）、節 7 は外部の型チェッカーとビルドで確認、節 9 は v44.10 のビルド・公式ドキュメント・編集セッション。項目ごとの内訳は「確認したこと」）

指定子ごとのページ: [effects](../../verse-language/effects.md) / [suspends](../../verse-language/suspends.md) / [decides](../../verse-language/decides.md) / [transacts](../../verse-language/transacts.md) / [reads](../../verse-language/reads.md) / [writes](../../verse-language/writes.md) / [allocates](../../verse-language/allocates.md) / [computes](../../verse-language/computes.md) / [converges](../../verse-language/converges.md) / [predicts](../../verse-language/predicts.md)

## どんなときに出るのか
エフェクトは、関数を呼んだ側にも伝わっていきます。中でno_rollbackの処理を1つでも呼んでいる関数は、その関数自体もno_rollbackになります。

3512が出やすいのは、こんな場面です。デバイスや管理クラスの`Activate`や`ChangeClass`のような状態を書き換える関数を、ifの条件で呼んだときです。引数付きの`<localizes>`メッセージ関数を、`<transacts>`や`<decides>`の関数の中、`option{}`の中で呼んだときも出ます（→ [LocalizedMessages](LocalizedMessages.md)）。

通貨を消費するようなno_rollbackのAPIを、`<transacts>`のイベントハンドラから呼んだ場合もそうです。例えば`interactable_component.OnStarted`は、v43のdigestでは`OnStarted(Agent:agent)<transacts><decides>:void`なので、本体がそのまま失敗コンテキストになります。`<suspends>`の関数をifの条件で呼んでも出ます。

## 直し方

### 1. 結果をいったん通常の文で受けてから判定する
```verse
# 断片
ActivateResult := TargetManager.Activate(Player, ID)   # 条件の外で呼ぶ
if (ActivateResult?):
    OnActivated()
```

関数は条件の外で呼んで、ifには結果だけを渡してあげます。これが基本の直し方です。

#### no_rollbackの関数の結果で分ける場合／待ってから成否を返す場合
```verse
using { /Verse.org/Simulation }

# 起動を受け付ける class。ボタンの処理から OnPressed、ラウンドの処理（suspends の文脈）から WaitForReady を呼ぶ
activation_manager<public> := class:
    ReadyEvent<public>:event(logic) = event(logic){}

    # 指定子なし = no_rollback（中で Signal を呼ぶ）。成否は logic で返す
    Activate<public>(ID:int):logic =
        if (ID >= 0):
            ReadyEvent.Signal(true)
            true
        else:
            false

    # 呼んだ側: no_rollback の関数は条件の外で呼び、結果だけを判定する
    OnPressed<public>(ID:int):void =
        Activated := Activate(ID)
        if (Activated?):
            Print("起動した")

    # 判定だけの <decides> 関数。<suspends> とは併用できないので分ける
    IsValidID<public>(ID:int)<decides><transacts>:void =
        ID >= 0

    # 待ってから成否を返す場合: <suspends><decides> は書けないので logic を返す
    WaitForReady<public>(ID:int)<suspends>:logic =
        Ready := ReadyEvent.Await()   # suspends の呼び出しは条件の外で受ける
        logic{Ready?, IsValidID[ID]}
```
（型チェック済み・v44.00）

中で`scene_event`を送って答えを問い合わせる自作関数は、no_rollbackになります。`SendUp`や`SendDown`はv43.10のdigestで指定子が付いていないためです。`SpawnProp`を包んだ自作関数も同じで、`SpawnProp`自体は`<transacts>`でも、包んだ側に指定子がなければ既定のno_rollbackになります（6）。

こういう関数を`if (T := Entity.QueryX(Agent)?)`のように呼ぶと3512になります。`Result := Entity.QueryX(Agent)`と通常の文で受けてから、`if (T := Result?)`にしましょう。

### 2. no_rollbackを含む処理は「成功イベント」側で行う
開始時のハンドラのように`<transacts>`を求められるコールバックでは、判定だけにします。巻き戻せない本処理は、`SucceededEvent`のような成功・完了イベントを購読した側で行ってあげましょう。

basic_interactableの`OnStarted`は、v43から長押しの「開始時」に呼ばれるように変わったようです（UEFNではまだ確認していません）。完了時の処理を`OnStarted`に置いていた場合は、`SucceededEvent`へ移す必要があります。

### 3. 指定子の組み合わせ
`<suspends>`と`<decides>`は一緒に付けられません（3656）。待ってから成否を返したい関数は、logicや`?T`、resultを返してあげます。`if (X := Event.Await())`のように、`<suspends>`の呼び出しをifの条件に書くのも3512なので、先にローカルに受けてから判定します。並べる順番は`<decides><transacts>`が慣例です。

指定子の無い標準APIはno_rollbackなので、`<decides>`や`<transacts>`の中では呼べません。例えば`inventory_component.GetEquippedItems():[]entity`は、v43のdigestに指定子がありません。

失敗コンテキストの中で装備中のitemを見たい場合は、`FindItems(item_component)`と各itemの`IsEquipped[]`を組み合わせます。どちらも`<reads>`です（UEFNのビルドではまだ確認していません）。`player.IsActive`のような、`<reads><decides>`の読み取り専用の失敗関数もあります。

`do:`ブロックの中には失敗する式を書けないので、forのジェネレータ節やifへ移してあげましょう。

### 4. 生成する処理は非decidesの関数にして、optionで返す
`AddEntities`でのエンティティ追加や、`Use`でのアビリティ使用は取り消せません。条件に置くのは`CanUse[...]`のような判定だけにして、本体は条件の外で呼びます。何かを作る関数は`SpawnItem():?item_component`のように、decidesを付けずにoptionを返す形がオススメです。

### 5. 公式ドキュメント（Book of Verse）による補足
`<computes>`、`<transacts>`、`<converges>`は、どれか1つだけしか付けられません。`<suspends>`、`<decides>`、`<reads>`、`<writes>`、`<allocates>`は組み合わせられます。同じ指定子を2回書くとエラーです。

`<suspends>`と`<decides>`を両方付けると3656になります。判定を`<decides>`の関数に分けて、suspendsの関数から`if (Check[X])`で呼んであげましょう。また、`<decides>`の関数を`F(x)`と丸括弧で呼ぶと3511です。失敗する可能性がある呼び出しは`[]`、失敗しない呼び出しは`()`なので、括弧を見れば失敗コンテキストが要るかが分かります。

失敗コンテキストの中ではsuspendsの関数を呼べないので、`if (V := AsyncGet()?)`は3512になります。1の書き方のように、先に受けてから判定してください。

varを読むには`<reads>`、setするには`<reads><writes>`（実質`<transacts>`）が必要です。`<computes>`の関数からはvarを読めません。エフェクトが足りないというエラーは、まずここを疑ってみましょう。

失敗はifの条件が、suspendsは`spawn{}`が吸収してくれます。`option{}`は失敗を値に変えます。

関数型は、エフェクトが少ない方がサブタイプになります。`<computes>`の関数は`<transacts>`や`<computes><decides>`の型に代入できますが、逆は3509です。条件で関数の値を選ぶとエフェクトは両方を合わせたものになるので、片方が`<decides>`なら呼び出しに`[]`が要ります。コールバックの引数を`<transacts><decides>`と広めに宣言しておくと、純粋な関数も失敗する関数も渡せます。

```verse
using { /Verse.org/Simulation }

# 関数を受け取り、失敗した要素を落として変換する（module 直下に置く）
KeepMapped<public>(Values:[]int, Fn(:int)<transacts><decides>:int):[]int =
    for (V : Values, R := Fn[V]) do R      # 失敗した要素は結果から落ちる

# 偶数なら半分にする。奇数では失敗する
HalfIfEven<public>(V:int)<computes><decides>:int =
    Mod[V, 2] = 0
    Quotient[V, 2]

# 失敗しない関数
Double<public>(V:int)<computes>:int = V * 2

# 呼ぶ側の class
mapper_demo<public> := class:
    Run<public>():void =
        Halves := KeepMapped(array{1, 2, 3, 4}, HalfIfEven)
        Doubled := KeepMapped(array{1, 2, 3}, Double)   # 失敗しない関数も同じ引数に渡せる
        Print("{Halves.Length} / {Doubled.Length}")
```
（型チェック済み・v44.00）

`<converges>`はネイティブ関数、抽象メソッド、型シグネチャ専用です。自作の関数の実装には付けられないので、digestに出てくる`<converges>`は真似しないようにしましょう。

deferの中では、suspendsや失敗する式、`return`が使えません（→ [DeferCleanup](DeferCleanup.md)）。公開した関数のエフェクトを後から変えるときの規則は、[PublishCompatibilityRules](PublishCompatibilityRules.md)を見てください。

### 6. 指定子のない関数はno_rollback
指定子を付けていない自作関数をifの条件から呼ぶと、3512「no_rollbackの効果を持つ関数を呼んでいる」になります。同じ場所でも、`<transacts>`を付けた関数や`<decides><transacts>`の関数なら通ります。つまり、指定子なしはno_rollbackです。

そのため、失敗コンテキストやclassの`block:`から呼ぶ関数には、`<transacts>`をはっきり書いておきましょう。`event.Signal`や`playable.Play`のような指定子なしの標準APIも、`<transacts>`の関数や失敗コンテキストの中では呼ばない前提で組みます。

指定子を付けると、同じ系統の部分だけが置き換わります。例えば`<reads>`を付けると、writesとallocatesは外れます。

Book of Verseには、指定子なしを`<transacts>`相当（失敗しない）とする記述もあります。ただ、v43.00のビルドではno_rollback扱いで3512になったので、実際の挙動に合わせてください。

### 7. 状態を読む・書くだけのヘルパーにも`<transacts>`を付ける
派生クラス用に作った小さなヘルパーに指定子を付け忘れると、それもno_rollbackです。`<transacts>`や`<decides>`の側から呼べず、型チェックで止まります。`<transacts>`を付ければ、UEFNのBuildAllも通ります。

理由は6と同じです。状態を読み書きするだけの関数には、最初から`<transacts>`（読むだけなら`<reads>`など）を付けておきましょう。

```verse
using { /Verse.org/Simulation }

# 残りエネルギーを持つ class。能力を使う処理から UseAbility を呼ぶ
energy_state<public> := class:
    var Current<public>:int = 100

    # 状態を書くだけのヘルパーにも <transacts> を付ける（付けないと no_rollback）
    Reduce<public>(Amount:int)<transacts>:void =
        set Current = Max(Current - Amount, 0)

    # 失敗コンテキストの中から Reduce を呼べる。足りなければ失敗し、減算も取り消される
    TrySpend<public>(Amount:int)<decides><transacts>:void =
        Amount <= Current
        Reduce(Amount)

    # 呼んだ側: if の条件で呼び、成功したときだけ減算が残る
    UseAbility<public>():void =
        if (TrySpend[30]):
            Print("使った（残り {Current}）")
        else:
            Print("エネルギーが足りない")
```
（型チェック済み・v44.00）

### 8. componentの付与（`AddComponents`）もno_rollback
強化の処理で`if (Entity.AddComponents(…))`のように付与を条件に入れると、エラーになります。普通の分岐に組み替えて、失敗してもいい判定は別の変数で行ってください。状態を変える処理は、失敗する可能性がある条件の中に置かないようにします。

結果を返す自作のヘルパーがno_rollbackになっている場合も、ifの条件で呼ぶと3512です。先に結果を変数で受けてから判定しましょう。

```verse
# 断片
Result := ApplyUpgrade(Target)      # no_rollback。条件の外で呼ぶ
if (Result.IsOk?):
    # 判定
```

ifの条件で呼べる関数を増やしたいときは、その関数に`<transacts>`を付けられないかを先に見てみましょう（→ 7）。

`AddComponents`に渡せるcomponentは、そのentityを対象に作ったものだけです。別のentityへ付け替えると、v44.00ではエラーログになります（→ [02_SceneGraphDesign/OneComponentPerBasePerEntity](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md)の6）。

### 9. `<predicts>`（クライアント側の予測）
ボタンを押してから画面が反応するまでの遅れを減らしたいときに使うのが`<predicts>`です。v44.10からユーザーのコードで使えます。

#### 9-1. 書き方
`<predicts>`を付けたメンバー関数は、まずプレイヤーの端末ですぐに動きます。そのあとサーバーが同じ関数を動かして値を確定するので、結果が違った場合はサーバー側が正しい値になります。報酬、ダメージ、撃破のような公平さに関わる処理は、`dictate:`ブロックに入れてください。

```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 命中を数えるデバイス。クライアントでも動かすには、入力イベントか PrePhysics に Subscribe して呼ぶ（9-3）
predicted_hit_device := class(creative_device):
    var Score<public>:int = 0       # 通常の var
    var Local<predicts>:int = 0     # 予測側で書ける var

    OnHit<public>()<predicts>:void =
        set Local += 1              # <predicts> の var は dictate: の外で書ける
        dictate:
            set Score += 1          # 通常の var は dictate: の中だけ
```
（`using`の行を除いた本体は、v44.10のビルドで確認しています）

次の書き方は3512になります。1つは、`<predicts>`の関数で、`dictate:`の外から普通のvarを書くことです。「data access has the 'dictates' effect, which is not allowed by its context」というエラーになります。

もう1つは、`<predicts>`の関数の中で、`dictate:`の外から`<predicts>`の付いていない関数を呼ぶことです。こちらは「calls a function … that has the 'transacts' effect, which is not allowed」になります。なお、`<predicts>`の付いていない関数の中に`dictate:`を書いてもエラーにはなりませんでした（どういう意味になるのかは、まだ確認していません）。

`<predicts>`の関数から呼べる標準APIは次のとおりです。

- 出力: `Print`（Verse / logの両方）、`log.DefaultLevel`、`ToDiagnostic`、`Err`
- 数学: `Floor` `Ceil` `Round` `Int` `Clamp` `Min` `Max` `Mod` `Quotient` `Sgn` `Pow` `Log` `Lerp` `ArcTan`・三角関数ほか、`IsAlmostEqual` `IsAlmostZero` `IsFinite`、`ToString(float)`、`Easing.Linear`
- 型のフィールド: `vector3`（UnrealEngine / Verse SpatialMathとも）・`vector2` / `vector2i`・`transform`・`color` / `color_alpha`、vector2の演算子
- Scene Graph: `entity`の`GetComponent` / `GetComponents` / `FindAncestorComponents` / `FindDescendantComponents` / `GetGlobalTransform` / `SetGlobalTransform` / `IsInScene`、`component.Entity` / `IsInScene`、`particle_system_component.Play/Stop`、`sound_component.Play/Stop`、`input_events`の5イベント

`creative_device`には`@predicts_compatible`が付いています。

#### 9-2. 言語のルール
付けられるのは、`struct<predicts>`、クラスやstructのメンバーの`var X<predicts>`、メンバー関数、モジュール直下の関数、interfaceのメソッドです。`class<predicts>`と`interface<predicts>`は3565「only allowed on structs」、モジュール直下のvarは3604になります。

`@predicts_compatible`は自分のクラスには付けられません（3593）。`(t:type)`のようなパラメトリックなstruct、関数、フィールドにも付けられません（3502）。ローカル変数に付けると3604です。付けていないローカル変数や引数、モジュール定数は、`<predicts>`の関数の中でそのまま使えます。`creative_device`の`@editable`フィールドにも付けられます。

overrideは、`<predicts>`でない親の関数を`<predicts>`の子でoverrideするのは大丈夫です。逆に、親が`<predicts>`で子に`<predicts>`が無い場合は別の関数扱いになり、3532や3523になります。フィールドは、親の`<predicts>`をoverrideすると自動で`<predicts>`になります。override側にも`<predicts>`を書くと、3523「inherited from the data member it overrides」です。

`var X<predicts>`にできる型は、int、float、logic、enum、`?T`、`vector3`、`transform`、`?entity`、自分のクラス（`class<computes>`を含む）への参照、structです。クラスの参照を同期しても、参照先の`<predicts>`でないフィールドまでは同期されません。`[]T`、`[K]V`、stringは3502「not supported yet」になります。

`<predicts>`の関数の中では、普通のvarは書くだけでなく読むこともできません。`Sleep`、`GetSimulationElapsedTime`、`spawn`、`entity.AddComponents`、`(super:)OnBeginSimulation()`も3512です。`entity{}`や自分のclass、普通のstructの生成も同じです（`struct<predicts>`は生成できます）。普通のvarに触る処理は`dictate:`の中に入れてください。

ifから呼ぶ自作の`<predicts>`関数には、`<transacts>`を付けてください。`<predicts>`のみや`<predicts><decides>`だとno_rollback扱いで、ifの条件から呼ぶと3512「has the 'no_rollback' effect」になります。`<predicts><decides><transacts>`を`if (F[])`で、`<predicts><transacts>:logic`を`if (F()?)`で呼ぶのは通ります。状態を変えない判定でも`<transacts>`が必要です。標準APIの`Floor[]`などは、そのままifの中で使えます。

`dictate:`は、ifの中、入れ子、波かっこの`dictate { … }`の形、ifの条件の中にも書けます。中では`spawn`も普通のvarの書き込みもできます。ただし値は返さないので、`X := dictate: …`は3510です。抜けた後に普通のvarを読むと3512、`<computes>`の関数の中に書いても3512になります。

入力は、`GetInputEvents(Action).BeginDetectEvent.Subscribe(Handler)`に`<predicts>`のハンドラ（`(Payload:tuple(player, logic))<predicts>:void`）を直接渡せます。`input_events`のイベントがv44.10で`<predicts>`になっているためです。

#### 9-3. 予測される範囲と書き方
予測されるのは、`/Verse.org/Input`の入力イベントと、`TickEvents.PrePhysics`や`PostPhysics`にSubscribeした`<predicts>`のメンバー関数です。サーバーのループから呼んだ`<predicts>`関数は、クライアントでは動きません。

メッシュのオーバーラップ、仕掛けのイベント、仕掛けの操作はサーバーだけで動きます。仕掛けの参照は普通のフィールドに置いて、`dictate:`の中で使ってください。v44.10の時点では、カスタム入力アクションと予測カメラは使えません。島のEnable Physics (Beta)がOnだと、`<predicts>`は無効になります。

transformは、Fortniteキャラクターのルートと、ほかの物に追従するentityは読むだけです。`keyframed_movement_component`を持つentityと、アクターや仕掛けに追従するものは、読むことも書くこともできません。

できない操作をすると、クライアントはその行で止まってログにエラーが出ます。同期していないentityの場合は、エラーも出ずに止まります。どちらもサーバー側は動くので、「予測が効いていない」ように見えます。

公式ドキュメントでは、次のような書き方が勧められています。

- 移動はDeltaTimeを掛ける
- 入力の値は`<predicts>`フィールドに入れて、tickで使う
- tickの実行順に頼らない（クライアントとサーバーで順番が違う可能性があります）
- 長いタイマーやクールダウンはサーバーで持ち、準備完了などの状態だけを`<predicts>`フィールドで共有する
- ループ音は、状態が変わったときだけ`Play()` / `Stop()`する
- すぐに反応させたいトリガーは距離で判定する
- 物は先にサーバーで作っておき、予測側で出し入れする。保存したentityは`IsInScene[]`で確かめる
- クライアントかサーバーかで分岐しない
- `<predicts>`フィールドは最小限にする

重さにも注意が必要です。予測コードにはフレームあたりの時間制限がありませんが、重い呼び出しは止められます。それが続くと、そのプレイヤーの`<predicts>`は自動で無効になり、サーバーだけで動く形に戻ります（編集セッションでは警告だけです）。

ネットワーク統計オーバーレイには、`Predicts: On`か`Auto-disabled`かを示す行があります。予測が効かないときは、まずこの行を見てみましょう。

#### 9-4. 実行時の動き
まず、クライアントが1つの場合です。クライアントで動くのは、入力イベントと`TickEvents.PrePhysics`にSubscribeした`<predicts>`関数です。サーバーのループなどから呼んだ`<predicts>`関数、`dictate:`の中、そこから`spawn`した処理は、クライアントでは動きません。

サーバーとクライアントが同じ`<predicts>`のvarを書き合うと、普通の実行順どおりサーバーの値が確定して、クライアントはそれに置き換わります。予測で書いた値が後から上書きされることはあっても、サーバー側の値が予測の値に巻き戻ることはありません。

予測で`+= 1`、サーバーだけで`+= 10`のように重ねても、予測の分が二重に足されることはありません。クライアントには「サーバーで確定した値＋まだ確定していない自分の入力」が表示されます。

注意したいのは、予測コードは1回の入力で何度も実行されることです。サーバーの確定が届くたびに、まだ確定していないフレームからやり直すためです。1回の押下でハンドラが5〜7回走り、`Print`も毎回出ました。

入力がある間は、tickの予測コードもくり返し走ります。そのため、回数を数える処理やログを予測コードに置くと、クライアント側では数が合わなくなります。数に意味があるものは`dictate:`の中に置いてください。

次は、PCとSwitch 2の2人の場合です。自分の端末では、他のプレイヤーの入力のハンドラも動きます。他人の入力はサーバー経由で届き、届いたフレームから実行し直して反映するので、自分の入力より遅れて出ます（このときは約60 msでした）。

2人が同じ`<predicts>`のvarに同時に足しても、数え落としや二重の加算はありませんでした。見た目は、自分の操作が早く反応して、相手の操作はスムージングがかかったように動きます。

ゲームが終わって始め直されると（2人目が観戦画面から入り直したときに起きました）、仕掛けの`OnBegin`はもう一度走りますが、componentの`OnBeginSimulation`は走り直しませんでした。同じプレイヤーの`PlayerAddedEvent`が2回届いて、入力が二重につながった例もあります。入力をつなぐときは、プレイヤーごとに「つないだかどうか」を覚えておきましょう。

設計するときは、プレイヤーごとに違う値をクライアントだけに残す書き方は無い、と考えてください。公式ドキュメントでは、サーバーは、購読した物と`<predicts>`フィールドでたどれる物のうち、そのプレイヤーの範囲にある物を同期するとされています。プレイヤーごとに違う位置にしたいものは、プレイヤーごとに別のentity（や値）をサーバー側で持ちます。

#### 9-5. 予測側からtransformを読み書きするときの規則
v44.00のdigestでは、`GetGlobalTransform`と`SetGlobalTransform`の説明に、`<predicts>`のコードからクライアントで呼んだときの規則が書かれています。実際の動きはまだ確認していません。v44.10のdigestで変わったかも見ていません。

クライアントの`<predicts>`からは、transform_componentを新しく足せません。予測で動かすentityには、サーバーで組み立てるときなど、`<predicts>`の外でtransform_componentを付けておきましょう。

クライアントで`SetGlobalTransform`を呼ぶと手元のコピーだけが動き、後から複製された値で確定か補正がされます。キャラクターの移動のようにScene Graphの外が動かしているtransformは、書いても後でサーバーの値に戻されます。

自分か祖先がentity以外のoriginに従っているtransformは、`<predicts>`からの読み書きを拒否されます。再シミュレーションで、そのoriginを巻き戻せないためです。

`entity.IsInScene[]`はv44.00で追加されたもので、`<predicts>`から呼べると書かれています。entityの参照を持ち続けるコードは、読む前にこれで確かめてください。`player_input.GetInputEvents`は「サーバーのセットアップ中に購読し、`<predicts>`のハンドラはクライアントでも動く」と書かれています。

## やりがちな失敗
3512を消すために判定の関数ごとno_rollbackにしてしまうと、呼び出し元を全部書き換える羽目になります。早めに「判定」と「実行」を分けておきましょう。`<suspends><decides>`を書こうとするのも、よくある失敗です。

## 確認したこと
- 公式ドキュメント: 5の内容、9-2の一部、9-3の範囲・制限・勧める書き方と重さ、9-4の最後の同期の説明。
- ビルドで確認（v43.00）: 指定子なしがno_rollbackになること（6）。
- ビルドで確認（v43.10）: `scene_event`を送る自作関数や`SpawnProp`を包んだ関数がno_rollbackになること（1）。
- ビルドで確認（v43.00〜v43.10）: `AddComponents`が条件で呼べないこと（8）。
- 確認済み（v43.10）: 状態を読み書きするヘルパーに`<transacts>`が要ること（7。外部の型チェッカーとBuildAllで一致）。
- 片側だけ確認（v43.00）: `FindItems`と`IsEquipped[]`で装備中のitemを見る形（3。外部の型チェッカーだけで、UEFNのビルドは未確認）。
- ビルドで確認（v44.10）: 9-1の本体と3512になる2つの反例。
- 確認済み（v44.10）: 9-2の言語ルール（ビルドと公式ドキュメント・編集セッションで、通る側と通らない側を確認）。
- 確認済み（v44.10）: 9-3の入力イベントと`PrePhysics`の予測、9-4のクライアント1つの動き（サーバーとクライアントの両方のログ）。
- 9-4の2人の場合: サーバーのログとPC側のクライアントのログで見たもの。見え方は目視です。
- 片側だけ確認: ゲームの始め直しで入力が二重につながった例（9-4）。
- `Predicts: On`の表示は、PCとSwitch 2で目視。自動で無効になる表示は未検証。
- 未検証: `<predicts>`の無い関数の中の`dictate:`の意味（9-1）、basic_interactableの`OnStarted`の変更（2）、9-5のtransformの規則の実行時の動き（digestの説明文のみ）。
- digestの宣言（v44.10）: `<predicts>`が付いた標準APIの一覧と`@predicts_compatible`。

## 関連
- [LocalizedMessages.md](LocalizedMessages.md)
- [DeferCleanup.md](DeferCleanup.md)
- [PublishCompatibilityRules.md](PublishCompatibilityRules.md)
- [CompileErrorCodes.md](CompileErrorCodes.md)
- [../02_SceneGraphDesign/OneComponentPerBasePerEntity.md](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md)
