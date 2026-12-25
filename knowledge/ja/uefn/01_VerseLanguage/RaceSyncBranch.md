# race / sync / branch の使い方とハマりどころ

> 要約: `race`を使ったらゲームが始まってすぐ終わる、と困らないように、待機関数の書き方と、どの処理が先に終わったかの受け取り方を紹介します。
> 対象: UEFN v43.00

## すぐ終わる原因から
raceは、どれか1つの処理が終わると、残りの処理をキャンセルします。そのため、`AwaitPlayerEliminated`のような待機関数が何も待たずに終わると、ゲーム本体の処理がすぐキャンセルされてしまいます。`GetFortCharacter[]`の失敗、デバイスの未設定、入力の取得失敗などで起きます。

同じ理由で、raceの中の処理でUIをHideすると、`HiddenEvent`を待っている別の処理が先に終わって、後の処理が打ち切られます。並行処理を書くときは、こういう所を順番に見ていきましょう。

## 書き方とハマりどころ

### 1. 待機関数は失敗したら`Sleep(Inf)`
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }

survival_round_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            for (Player : Playspace.GetPlayers()):
                spawn{ReportRound(Player)}   # プレイヤーごとに並行して走らせる

    ReportRound(Player:player)<suspends>:void =
        Survived := RunRound(Player)
        if (Survived?):
            Print("生き残った")
        else:
            Print("撃破された")

    # 戻り値: 時間いっぱい生き残れば true
    RunRound(Player:player)<suspends>:logic =
        race:
            block:
                Sleep(60.0)
                true
            block:
                AwaitEliminated(Player)
                false

    AwaitEliminated(Player:player)<suspends>:void =
        if (Character := Player.GetFortCharacter[]):
            Character.EliminatedEvent().Await()
        else:
            Sleep(Inf)   # キャラクターが取れないなら待ち続けて、race を終わらせない
```
（型チェック済み・v44.00）

AwaitEliminatedは、キャラクターが取れなかった場合に`Sleep(Inf)`で待ち続けます。この処理が先に終わることは無くなるので、raceがいきなり終わることもありません。

「失敗するまで戻らない」という決まりの`AwaitFail()<suspends>`を持つabstractなcomponentを作り、条件が無い派生は`Sleep(Inf)`にする設計も使えます。失敗条件が1つも無いときは、raceそのものを省いて大丈夫です。

### 2. どれが終わったかはraceの値で受け取り、後処理は外で

#### 先に終わった処理で分ける場合
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# どの操作で終わったかを表す
dialog_choice<public> := enum:
    Closed
    Ok
    Cancel

dialog_component<public> := class<final_super>(component):
    # 画面側が Signal する
    ClosedEvent<public>:event() = event(){}
    OkEvent<public>:event() = event(){}
    CancelEvent<public>:event() = event(){}

    OnSimulate<override>()<suspends>:void =
        Choice := AwaitChoice()
        HideDialog()                       # 後始末は race を抜けてから
        case (Choice):
            dialog_choice.Ok => GoNext()
            dialog_choice.Cancel => GoBack()
            dialog_choice.Closed => {}

    # 先に終わった block の値が race の値になる
    AwaitChoice()<suspends>:dialog_choice =
        race:
            block:
                ClosedEvent.Await()
                dialog_choice.Closed
            block:
                OkEvent.Await()
                dialog_choice.Ok
            block:
                CancelEvent.Await()
                dialog_choice.Cancel

    HideDialog():void = Print("閉じる")
    GoNext():void = Print("次へ")
    GoBack():void = Print("戻る")
```
（型チェック済み・v44.00）

各blockの最後の式をenumの値にすると、先に終わったblockの値がraceの値になります。ダイアログを閉じる後始末や「次へ」「戻る」の分岐は、raceを抜けてからしてあげてください。

#### 時間切れを付ける場合
```verse
Cleared := race:
    block:
        RunSteps()
        true
    block:
        Sleep(TimeLimit)
        false
```

片方のblockを`Sleep`にして、両方のblockで同じ型の値を返します。1のRunRoundも同じ形です。

NPCが次の行動を決めるループのように外部APIを待つ場合は、`race{ 行動; Sleep(Interval*2) }`でタイムアウトを付けて、止まったままになるのを防ぎましょう。

### 3. 長く動く処理は外から止められるようにする
```verse
using { /Verse.org/Simulation }

# 段階の共通の流れだけを持つ基底。本体は派生の OnBegin
game_phase<public> := class<abstract>:
    # 外から段階を止めるときに Signal する
    EndEvent<public>:event() = event(){}

    # suspends でない関数（ボタンのハンドラなど）からも呼べる。すぐ戻る
    Begin<public><final>(Participants:[]agent):void =
        spawn{Run(Participants)}

    Run<private>(Participants:[]agent)<suspends>:void =
        race:
            OnBegin(Participants)   # 派生の本体（永久ループでもよい）
            EndEvent.Await()        # 外からの停止

    OnBegin<protected>(Participants:[]agent)<suspends>:void

# 派生は停止処理を書かずに、本体だけ書く
countdown_phase<public> := class(game_phase):
    OnBegin<override>(Participants:[]agent)<suspends>:void =
        loop:
            Sleep(1.0)
            Print("参加者: {Participants.Length}")
```
（型チェック済み・v44.00）

spawnして、その中で本体とEndEventをraceします。派生側は本体を書くだけで、停止の処理を書かずに済みます。

もし`for (X : Items): X.RunForever()`のように順番にAwaitしていると、終わらない要素で後ろが止まり、外から止めることもできません。

### 4. syncで両方終わるまで待つ
```verse
OnSimulate<override>()<suspends>:void =
    sync:
        (super:)OnSimulate()       # 基底のループ
        WatchCheckpoints()         # 自分の監視
```

基底のOnSimulateを残したまま、自分の監視を足したいときはこの形です。

### 5. branchで並行して動かす
`branch:`は、関数の中だけで並べたい処理に使います。「N秒後に案内文を消す」のような、その段階の中だけで使うタイマーに使うと、本体は待機を続けられます。呼び出し元のタスクが終わるかキャンセルされると、自動でキャンセルされます。

branchを書いた関数が先に終わると、「Verse VMを使用」がオフのセッションではそこで止まり、オンのセッションでは呼び出し元のタスクが続く間は動き続けます（v44.10）。タイマーが終わる前に関数が戻る可能性がある場合は、`spawn`で始めてください（[並行処理の規則](ConcurrencyRules.md)の5）。

### 6. 長さが決まらない配列のどれか1つを待つ
Verseのraceは書いた式しか並べられないので、配列の要素数ぶんのraceは直接書けません。そこで、配列を半分に分けながら再帰でraceします。

```verse
using { /Verse.org/Simulation }

race_util<public> := module:
    # Array のどれか 1 つで F が終わるまで待ち、その値を返す
    RaceArray<public>(Array:[]t, F(Element:t)<suspends>:u where t:type, u:type)<suspends>:u =
        if (Array.Length > 1, Mid := Floor(Array.Length / 2), L := Array.Slice[0, Mid], R := Array.Slice[Mid]):
            race:
                RaceArray(L, F)
                RaceArray(R, F)
        else if (First := Array[0]):
            F(First)
        else:
            Sleep(Inf)
            Err("unreachable")   # 戻り値型 u を満たすための到達しない式。digest の Err は Message 引数付き
```
（型チェック済み・v44.00）

`Err()`（引数なし）でもビルドは通ります。ただ、digestの宣言は`Err(Message:string)`だけなので、例では`Err("…")`と書いています。

どの要素が先に終わったかを知りたい場合は、`F`を`tuple(?agent, id)`のようにIDも一緒に返す関数で包んであげます。

### 7. 知っておきたい決まり
raceは、中の処理を上から順に開始します。ある処理が中断せずに終わると、その場でraceも終わり、後ろの処理は開始すらされません。最初の「すぐ終わる」問題は、これが原因です。

タイムアウトで`option{V}`と`false`を返すraceは、戻り値の型を`?t`とはっきり書いてください。書かないと`comparable`に広がって、`?`で取り出せなくなります。2の`Cleared`のように、両方のblockの型がそろっていれば問題ありません。

似た名前の`rush`は、残りの処理をキャンセルしないので取り違えないようにしましょう。branchは、関数や呼び出し元のタスクが終わったときに止まることがあるため、最後までやり切る処理にはspawnを使います。loopの本体にbranch / rushを直接書くと、3552になります。

syncには、中断する可能性がある処理が2つ以上必要です（3538）。4の書き方は両方がsuspendsなので大丈夫です。

raceなどの中に直接書いた`return`は、関数全体から戻ります。次の書き方はビルドでエラーになります（[並行処理の規則](ConcurrencyRules.md)）。

| 書き方 | エラー |
|---|---|
| raceが関数の最後の式 | 3534 |
| loopの中のraceに書いた`break` | 3581 |
| branchの中のreturn / break | 3556 |

raceの中には書かずに、raceの値を受け取って外で分岐しましょう。詳しくは[並行処理の規則](ConcurrencyRules.md)にまとめています。

## やりがちな失敗
待機関数で、失敗したときの処理を空にすると、raceがすぐ終わってしまいます。raceの中でHideやSignalをして、ほかの処理の完了条件を満たしてしまうのもよくある失敗です。後始末はraceの外で行ってください（2）。

## 関連
- [並行処理の規則](ConcurrencyRules.md)
- [deferによる後片付けの一元化](DeferCleanup.md)
- [コンパイルエラー番号と回避策](CompileErrorCodes.md)
