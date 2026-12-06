# エフェクト指定子と no_rollback（エラー 3512 の回避）

> 要約: no_rollback な処理（巻き戻せない処理）と `<suspends>` は失敗コンテキスト・`<transacts>` 文脈で呼べず、エラー 3512「effects that are not allowed by its context」になる。この制約は呼び出し元へ伝播する。指定子の組み合わせ・配置を決めるときに参照する。
> 対象: UEFN v44.00 ／ 確かさ: 公式ドキュメント（節 1・6・8 はビルドで確認（v43.00〜v43.10）、節 7 は外部の型チェッカーとビルドで確認、節 9 は digest（v44.00）の宣言のみ）

## 問題 / 背景
- エフェクトは関数の呼び出し連鎖を通じて伝播する。内部で no_rollback を1つでも呼ぶ関数は、それ自体が no_rollback になる。
- 3512 になる代表例:
  - デバイスや管理クラスの `Activate` / `ChangeClass` など状態を書き換える関数を `if` の条件節で呼ぶ。
  - 引数付きの `<localizes>` メッセージ関数を `<transacts>` / `<decides>` 関数の中や `option{}` の中で呼ぶ（→ [LocalizedMessages](LocalizedMessages.md)）。
  - 通貨消費など no_rollback な API を `<transacts>` のイベントハンドラ（例: `interactable_component.OnStarted`。v43 の digest では `OnStarted(Agent:agent)<transacts><decides>:void` で、本体が失敗コンテキストになる）から呼ぶ。
  - `<suspends>` 関数を if の条件節で呼ぶ。

## 解決策

### 1. 結果をいったん通常の文で受けてから判定する
```verse
# 断片
ActivateResult := TargetManager.Activate(Player, ID)   # 条件の外で呼ぶ
if (ActivateResult?):
    OnActivated()
```

#### no_rollback の関数の結果で分ける場合／待ってから成否を返す場合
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
- 実例（ビルドで確認（v43.10））: 中で `scene_event` を送って答えを問い合わせる自作関数（`SendUp` / `SendDown` は v43.10 の digest で指定子なし = no_rollback）、`SpawnProp` を包んだ自作関数（`SpawnProp` 自体は `<transacts>` だが、包んだ関数に指定子を付けていなければ既定で no_rollback。6）は no_rollback になり、`if (T := Entity.QueryX(Agent)?)` のように失敗コンテキストで呼ぶと 3512。`Result := Entity.QueryX(Agent)` と通常の文で受けてから `if (T := Result?)` にする。

### 2. no_rollback を含む処理は「成功イベント」側で行う
`<transacts>` を要求するコールバック（例: 開始時ハンドラ）では判定だけにし、no_rollback な本処理は成功/完了イベント（`SucceededEvent` 等）の購読側で行う。
未検証（v43 以降で変わった可能性）: v43 で basic_interactable の `OnStarted` が長押しの「開始時」に呼ばれるよう変わった。完了時の処理を `OnStarted` に置いていた設計は `SucceededEvent` へ移す必要があり、この原則と同じ方向。

### 3. 指定子の組み合わせ規則
- `<suspends>` と `<decides>` は併用できない（3656）。待ってから成否を返したい関数は `logic` / `?T` / `result` を返す。`if (X := Event.Await())` のように `<suspends>` の呼び出しを if 条件に書くのも 3512（ローカルに受けてから判定）。
- 順序の慣例は `<decides><transacts>`。
- 指定子の無い標準 API は no_rollback なので `<decides>` / `<transacts>` の中で呼べない。例: `inventory_component.GetEquippedItems():[]entity`（v43 の digest に指定子なし）。失敗コンテキストの中で装備中の item を見るなら `FindItems(item_component)` ＋ 各 item の `IsEquipped[]`（どちらも `<reads>`）を使う（片側だけ確認（v43.00）。外部の型チェッカーで確認し、UEFN のビルドでは未確認）。
- `<reads><decides>`（例: `player.IsActive`）のように読み取り専用の失敗関数もある。
- `do:` ブロックの中には失敗式を書けない。for のジェネレータ節や if へ移す。

### 4. 生成系は非 decides 関数にして option で返す
エンティティ追加（`AddEntities`）やアビリティ使用（`Use`）のような取り消せない処理は、判定（`CanUse[...]`）だけを条件で行い、本体は条件の外で呼ぶ。生成関数は `SpawnItem():?item_component` のように「非 decides で option を返す」形にする。

### 5. 公式ドキュメント（Book of Verse）による補足
- （公式ドキュメント）`<computes>` / `<transacts>` / `<converges>` は排他で1つだけ。`<suspends>` / `<decides>` / `<reads>` / `<writes>` / `<allocates>` は組み合わせられる。同じ指定子の重複もエラー。
- （公式ドキュメント）`<suspends>` と `<decides>` の併用は 3656。判定を `<decides>` 関数に分け、suspends 関数から `if (Check[X])` で呼ぶ。
- （公式ドキュメント）`<decides>` 関数を `F(x)` と丸括弧で呼ぶと 3511。失敗し得る呼び出しは `[]`、失敗しない呼び出しは `()`。括弧の種類で失敗コンテキストが要るかが分かる。
- （公式ドキュメント）失敗コンテキストの中で suspends 関数を呼べない（`if (V := AsyncGet()?)` は 3512）。先に受けてから判定する（1 の書き方）。
- （公式ドキュメント）var を読むには `<reads>`、`set` には `<reads><writes>`（実質 `<transacts>`）が要る。`<computes>` の関数から var は読めない。エフェクト不足のエラーはまずここを疑う。
- （公式ドキュメント）`if` の条件は失敗を、`spawn{}` は suspends を吸収する。`option{}` は失敗を値に変える。
- （公式ドキュメント）関数型のエフェクトは「少ない方がサブタイプ」。`<computes>` の関数は `<transacts>` や `<computes><decides>` の型に代入できるが、逆は 3509。条件で関数値を選ぶとエフェクトは和集合になり、片方が `<decides>` なら呼び出しに `[]` が要る。コールバックの引数型を `<transacts><decides>` と広く宣言すると、純粋な関数も失敗する関数も渡せる。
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
- （公式ドキュメント）`<converges>` はネイティブ関数・抽象メソッド・型シグネチャ専用で、自作の関数の実装には付けられない。digest に出てくる `<converges>` を真似しない。
- （公式ドキュメント）`defer` の中では suspends・失敗する式・`return` が使えない（→ [DeferCleanup](DeferCleanup.md)）。
- 公開した関数のエフェクトの変更規則 → [PublishCompatibilityRules](PublishCompatibilityRules.md)。

### 6. 指定子なし関数の既定エフェクトは no_rollback（ビルドで確認（v43.00））
- 指定子のない自作関数を if 条件（失敗コンテキスト）から呼ぶと 3512「no_rollback の効果を持つ関数を呼んでいる」になる。`<transacts>` を付けた関数と `<decides><transacts>` の関数は、同じ場所で呼んでも通る。**指定子なし = no_rollback**（v43.00 のビルドで確認）。
- したがって、失敗コンテキストや class の `block:` から呼ぶ関数には `<transacts>` を明示する。指定子なしの標準 API（`event.Signal`、`playable.Play` など）も、`<transacts>` の関数や失敗コンテキストの中では呼ばない前提で組む。
- 指定子を付けると、そのファミリーのビットだけが置き換わる（`<reads>` を付けると writes と allocates が外れる）。
- Book of Verse の一部の記述には、指定子なしを `<transacts>` 相当（失敗しない）とするものがあるが、v43.00 のビルドでは no_rollback 扱い（3512）だった。実際の挙動を正とする。

### 7. 状態を読む・書くだけのヘルパーには `<transacts>` を明示する（確認済み（v43.10）: 外部の型チェッカーと BuildAll の 2 方向で一致）
- 派生クラス用に作った小さなヘルパーに指定子を付け忘れると no_rollback になり、`<transacts>` / `<decides>` 側から呼べずに型チェックで止まった（6 と同じ理由。`<transacts>` を付けると UEFN の BuildAll も通った）。状態を読む・書くだけの関数は最初から `<transacts>`（読むだけなら `<reads>` など）を付ける。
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

### 8. component の付与（`AddComponents`）も no_rollback。no_rollback になっている自作関数は if 条件で呼べない（ビルドで確認（v43.00〜v43.10））
- 強化処理で `if (Entity.AddComponents(…))` のように付与を条件に入れるとエラーになる。通常の分岐に組み替え、失敗してもよい判定は別の変数で行う。状態を変える処理は failable な条件の中に置かない。
- 自作の「結果を返すヘルパー」に no_rollback の効果が付いている場合も、`if` の条件節で呼ぶと 3512 になる。結果を先に変数へ受けてから判定する。
```verse
# 断片
Result := ApplyUpgrade(Target)      # no_rollback。条件の外で呼ぶ
if (Result.IsOk?):
    # 判定
```
- 「if 条件の中で呼べる関数」を増やしたいなら、関数に `<transacts>` を付けられるかを先に見る（→ 7）。
- `AddComponents` に渡す component は、その entity を対象に作ったものに限る（v44.00 の digest の説明文。別の entity への付け替えは v44.00 ではエラーログになる → [02_SceneGraphDesign/OneComponentPerBasePerEntity](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md) の 6）。

### 9. `<predicts>`（クライアント側）から transform を読み書きするときの規則（digest（v44.00）の説明文。実行時は未確認）
v44.00 の digest で、`GetGlobalTransform` / `SetGlobalTransform` の説明に「`<predicts>` のコードからクライアントで呼んだとき」の規則が足された。ユーザーのコードに `<predicts>` を書けるかは v44.00 時点で未確認（`<predicts>` が付いた宣言は `<epic_internal>` の 1 つだけ）だが、予測の設計をするときの前提として残す。
- `SetGlobalTransform`: クライアントの `<predicts>` からは transform_component を新しく足せない。予測で動かす entity には、`<predicts>` の外（サーバーでの構築時など）で transform_component を付けておく。
- `SetGlobalTransform` をクライアントで呼ぶと手元のコピーだけが動き、あとで複製された値で確定または補正される。キャラクター移動など Scene Graph の外が動かしている transform は、書いても後でサーバーの値に戻される。
- entity 以外の origin に（自分か祖先が）従っている transform は、`<predicts>` からの読み書きを拒否される（再シミュレーションでその origin を巻き戻せないため）。
- `entity.IsInScene[]`（v44.00 で追加）は `<predicts>` から呼べると書かれている。entity への参照を持ち続けるコードは、読む前にこれで確かめる。
- `player_input.GetInputEvents` は「サーバーのセットアップ中に購読し、`<predicts>` のハンドラはクライアントでも動く」と書かれている。

## アンチパターン
- 3512 を消すために判定関数ごと no_rollback 化し、呼び出し元を全部書き換える羽目になる（早い段階で「判定」と「実行」を分ける）。
- `<suspends><decides>` を書こうとする。

## 関連
- [LocalizedMessages.md](LocalizedMessages.md)
- [DeferCleanup.md](DeferCleanup.md)
- [PublishCompatibilityRules.md](PublishCompatibilityRules.md)
- [CompileErrorCodes.md](CompileErrorCodes.md)
- [../02_SceneGraphDesign/OneComponentPerBasePerEntity.md](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md)
