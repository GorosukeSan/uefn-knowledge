# 成否と理由の返し方（logic より result / enum / option）

> 要約: 関数の戻り値をlogicにしたら、なぜ失敗したのかが分からなくて困った、というときのページです。理由がいくつもあるならenum、エラーの値を持つならresult、未設定はoptionで表しましょう。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント

## logicや特別な値で困ること
logicで返すと、UIに「残高不足」「もう持っている」「保存に失敗」のような理由を表示できません。`0`を「未設定」にすると、本当の0と区別がつきません。

参照したときに`{}`を作ってごまかすgetterも、初期化の漏れを隠してしまいます。

### 1. 理由がいくつもあるならenum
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

終了の理由も、`finish_reason := enum{Completed, Aborted}`のようにします。

次の例は、関数がenumを返して、呼んだ側がcaseで表示を分ける形です。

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

`PurchasedButNotApplied`のように、後の処理だけ失敗した状態も1つの値にしておくと、呼んだ側で表示を分けられます。

### 2. 段階的な初期化はresultで返して、`GetSuccess[]`で判定する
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

`result`が成功かどうかは、`not R.GetError[]`でも判定できます。ただ二重否定になるので、`GetSuccess[]`の方がオススメです。

`result(s, e)`は`<internal>`のinterfaceなので、自分で実装することはできません。値は`MakeSuccess(X)`（型は`result(s, false)`）と`MakeError(E)`（`result(false, e)`）で作ります。

標準APIにもresultを返すものが増えています。v43では、`agent_group.AddMember` / `RemoveMember`の戻り値が`result(void, …)`に変わりました。以前は`result(comparable, …)`で、受けるだけの書き方なら直す必要はありません（→ [VersionMigration](VersionMigration.md)）。成功の値が要らない操作は、`result(void, エラー型)`にそろえましょう。

### 3. 未設定はoption
`var Limit:?int = false`のようにします。0や-1のような特別な値は使いません。

### 4. プレイヤーごとの状態は参加時に作り、参照は失敗式にする
状態を作るのは、参加したときの1か所だけにします。参照は`State[Player]`で失敗させて、呼ぶ側で扱ってもらいます。参照するたびに既定値を作るのは避けてください。

### 5. 必須の依存はダミーで初期化して`or Err()`で表明する（任意）
```verse
# 断片
var Manager:manager_component = manager_component{Entity := entity{}}
OnBegin():void =
    set Manager = Entity.GetComponent[manager_component] or Err("manager_component is missing")
```

この形だと、使うたびにoptionを外す手間が省けます。ただし`Err`は失敗とは違って、巻き戻すことも捕まえることもできない実行時エラーで、Verseランタイムを止めます。本番では慎重に使って、使う場合はメッセージで原因を追えるようにしておきましょう。

spawnしたタスクの中で呼んでも、そのタスクだけで済むとは考えないでください。公式ドキュメントには「spawnしたタスクだけが終わる」という記述がありますが、digestの説明と食い違うので採っていません（要確認）。実機でどこまで影響が出るかは、UEFNではまだ確認していません。

v43では、前に宣言した`<final>`で`@editable`でないフィールドを、初期化式で参照できるようになりました。ただ、初期化式で呼べる関数は`<converges>`のものだけで、`GetComponent[...]`のような実行時の取得は書けません。そのため、このダミー初期化はv43でも必要です（→ [ClassInitialization](ClassInitialization.md)）。

### 6. 3通りの結果は`<decides>`と`?t`
`F()<decides>:?t`にすると、「入力が不正などで失敗」「処理は終わったが該当なし（空のoption）」「値あり」を区別できます。enumを作るほどではないときに便利です。

3の「未設定はoption」と組み合わせた例がこちらです。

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

## やりがちな失敗
「成功か失敗か」の2つだけをlogicで返して、UI側で理由を推測するのはやめておきましょう。参照の関数の中で「無ければ作る」のも避けます（例外はセーブデータのGetです → [SaveDataPatterns](SaveDataPatterns.md)）。

## 確認したこと
- 公式ドキュメント: このページ全体の使い分けと、6の3通りの表し方。
- digestの宣言（v43）: `result`が自作で実装できないことと値の作り方、`Err`がVerseランタイムを止めること。
- 要確認: `Err`がspawnしたタスクだけで済むかという公式ドキュメントの記述は、digestと食い違っています。
- 未検証: `Err`の実機での影響範囲。

## 関連
- [SaveDataPatterns](SaveDataPatterns.md)
- [ClassInitialization](ClassInitialization.md)
- [VersionMigration](VersionMigration.md)
- [FailableIdioms](FailableIdioms.md)
