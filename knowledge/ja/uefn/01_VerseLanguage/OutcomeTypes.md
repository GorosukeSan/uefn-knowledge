# 成否と理由の返し方（logic より result / enum / option）

> 要約: 失敗理由が複数ある操作は enum、エラー値を持つ処理は `result`、「未設定」は option で表す。意味の読めない logic や 0 などの特別値、「無ければ既定値を作る」getter は使わない。関数の戻り値型を決めるときに参照する。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント

## 問題 / 背景
- logic で返すと UI が理由（残高不足 / 既に所有 / 保存失敗）を表示できない。
- `0` を「未設定」とすると正当な 0 と区別できない。
- 参照時に `{}` を生成してごまかす getter は、初期化漏れを隠す。

## 解決策
### 1. 理由が複数なら enum
```verse
# 断片
purchase_result := enum:
    Purchased
    AlreadyOwned
    InsufficientFunds
    InvalidItem
    SaveFailed
    PurchasedButNotApplied      # 後段だけ失敗しても購入は取り消さない
```
終了理由も `finish_reason := enum{Completed, Aborted}` のようにする。

関数が enum を返し、呼んだ側が case で表示を分ける形:
```verse
using { /Verse.org/Simulation }

# 購入の結果。理由ごとに値を分ける
purchase_result<public> := enum:
    Purchased
    AlreadyOwned
    InsufficientFunds
    PurchasedButNotApplied      # 後段だけ失敗しても購入は取り消さない

# 購入を受け付ける class。購入ボタンの処理から OnBuyPressed を呼ぶ
shop<public> := class:
    Price<public>:int = 30
    var Gold:int = 100
    var Owned:[]int = array{}

    Purchase<public>(ItemID:int):purchase_result =
        if (Owned.Find[ItemID]):
            return purchase_result.AlreadyOwned
        if (Gold < Price):
            return purchase_result.InsufficientFunds
        set Gold -= Price
        set Owned += array{ItemID}
        if (TryApply[ItemID]):
            purchase_result.Purchased
        else:
            purchase_result.PurchasedButNotApplied

    # 後段の処理（装備など）。ここでは成否だけを返す
    TryApply<public>(ItemID:int)<decides><transacts>:void =
        ItemID >= 0

    # 呼んだ側: 理由ごとに表示を分ける
    OnBuyPressed<public>(ItemID:int):void =
        case (Purchase(ItemID)):
            purchase_result.Purchased => Print("購入した")
            purchase_result.AlreadyOwned => Print("もう持っている")
            purchase_result.InsufficientFunds => Print("お金が足りない")
            purchase_result.PurchasedButNotApplied => Print("購入したが装備できなかった")
```
（型チェック済み・v44.00）

### 2. 段階的な初期化は result で返し `GetSuccess[]` で判定
```verse
using { /Verse.org/Simulation }

# 準備に失敗した理由
setup_error<public> := enum:
    NoPlayers
    TooManyPlayers

# ラウンドの準備をする class。ラウンドを始める処理から StartRound を呼ぶ
round_setup<public> := class:
    MaxPlayers<public>:int = 8

    # 成功なら先頭のプレイヤー、失敗なら理由を返す。値は MakeSuccess / MakeError で作る
    Initialize<public>(Players:[]player):result(player, setup_error) =
        if (Players.Length > MaxPlayers):
            return MakeError(setup_error.TooManyPlayers)
        if (First := Players[0]):
            MakeSuccess(First)
        else:
            MakeError(setup_error.NoPlayers)

    # 呼んだ側: 成功値は GetSuccess[]、理由は GetError[] で取り出す
    StartRound<public>(Players:[]player):void =
        Setup := Initialize(Players)
        if (Leader := Setup.GetSuccess[]):
            Print("開始")
        else if (Reason := Setup.GetError[]):
            case (Reason):
                setup_error.NoPlayers => Print("プレイヤーがいない")
                setup_error.TooManyPlayers => Print("人数が多すぎる")
```
（型チェック済み・v44.00）
`result` を失敗式にするには `not R.GetError[]` とも書けるが、二重否定になるので `GetSuccess[]` を使う。
- `result(s, e)` は `<internal>` の interface なので自作で実装できない。値は `MakeSuccess(X)`（型は `result(s, false)`）と `MakeError(E)`（`result(false, e)`）で作る（digest の宣言）。
- 標準 API も result を返すものが増えている。v43 では `agent_group.AddMember` / `RemoveMember` の戻り値が `result(void, …)` に変わった（以前は `result(comparable, …)`。受けるだけの書き方は修正不要。→ [VersionMigration](VersionMigration.md)）。成功値が要らない操作は `result(void, エラー型)` にそろえる。

### 3. 未設定は option
`var Limit:?int = false`。特別値（0, -1）を使わない。

### 4. プレイヤー別状態は参加時に1か所で作り、参照は失敗式
`State[Player]` で失敗させ、呼び出し側で扱う。参照のたびに既定値を生成しない。

### 5. 必須依存はダミー初期化 + `or Err()` で表明する（任意）
```verse
# 断片
var Manager:manager_component = manager_component{Entity := entity{}}
OnBegin():void =
    set Manager = Entity.GetComponent[manager_component] or Err("manager_component is missing")
```
option を外す手間は省けるが、`Err` は失敗と違って巻き戻しも捕捉もできない実行時エラーで、**Verse ランタイムを止める**（v43 digest の説明「Halts the Verse runtime」）。本番では慎重に使い、使うならメッセージで原因を追えるようにする。spawn したタスクの中でもそのタスクだけで済むと考えない（公式ドキュメントの「spawn したタスクだけが終わる」という記述は digest の説明と食い違うため、採らない。要確認）。実機での影響範囲の確認はまだ未検証。
- v43 で「前に宣言した `<final>` かつ非 `@editable` のフィールドの参照」が初期化式で書けるようになったが、初期化式で呼べる関数は `<converges>` のものだけで、`GetComponent[...]` のような実行時の取得は書けない。このダミー初期化は v43 でも必要（→ [ClassInitialization](ClassInitialization.md)）。

### 6. 3通りの結果は `<decides>` ＋ `?t`（公式ドキュメント）
`F()<decides>:?t` で「入力不正などで失敗」「処理は完了したが該当なし（空の option）」「値あり」を区別できる。enum を作るほどではないときに使う。

3 の「未設定は option」と合わせた例:
```verse
using { /Verse.org/Simulation }

# 制限時間と記録を持つ class。ラウンドの処理から Describe と Report を呼ぶ
round_rules<public> := class:
    # 未設定は option で表す（0 や -1 を特別な値にしない）
    var Limit:?int = false
    var BestTimes:[player]int = map{}

    SetLimit<public>(Seconds:int):void =
        set Limit = option{Seconds}

    Describe<public>():string =
        if (Seconds := Limit?):
            "制限 {Seconds} 秒"
        else:
            "制限なし"

    # 3 通りの結果: 対象が不正なら失敗、記録が無ければ空の option、あれば値
    LookUp<public>(Player:player)<decides><transacts>:?int =
        Player.IsActive[]
        if (Best := BestTimes[Player]):
            option{Best}
        else:
            false

    # 呼んだ側: 失敗・空・値ありを分ける
    Report<public>(Player:player):void =
        if (Found := LookUp[Player]):
            if (Best := Found?):
                Print("最速 {Best} 秒")
            else:
                Print("記録なし")
        else:
            Print("プレイヤーがもういない")
```
（型チェック済み・v44.00）

## アンチパターン
- 二値の logic で「成功/失敗」だけ返し、UI 側で理由を推測する。
- 参照関数の中で「無ければ作る」（例外: セーブデータの Get → [SaveDataPatterns](SaveDataPatterns.md)）。

## 関連
- [SaveDataPatterns](SaveDataPatterns.md)
- [ClassInitialization](ClassInitialization.md)
- [VersionMigration](VersionMigration.md)
- [FailableIdioms](FailableIdioms.md)
