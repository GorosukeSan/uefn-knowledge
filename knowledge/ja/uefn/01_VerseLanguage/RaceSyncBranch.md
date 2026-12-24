# race / sync / branch の使い方とハマりどころ

> 要約: `race`を使ったらゲームが始まってすぐ終わる、と困らないように、待機関数の書き方と勝った枝の受け取り方を紹介します。
> 対象: UEFN v43.00

## すぐ終わる原因から
raceは、最初に終わった枝が勝って、ほかの枝をキャンセルします。そのため、`AwaitPlayerEliminated`のような待機関数が何も待たずに終わると、ゲーム本体の枝がすぐキャンセルされてしまいます。`GetFortCharacter[]`の失敗、デバイスの未設定、入力の取得失敗などで起きます。

同じ理由で、raceの枝の中でUIをHideすると、`HiddenEvent`を待っている別の枝が先に終わって、後の処理が打ち切られます。並行処理を書くときは、こういう所を順番に見ていきましょう。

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
            Sleep(Inf)   # 前提が取れないなら永遠に勝たない
```
（型チェック済み・v44.00）

AwaitEliminatedは、キャラクターが取れなかった場合に`Sleep(Inf)`で待ち続けます。こうしておくと、前提が取れない枝は永遠に勝たないので、raceがいきなり終わることはありません。

「失敗するまで戻らない」約束の`AwaitFail()<suspends>`を持つ抽象componentを作り、条件が無い派生は`Sleep(Inf)`にする設計も使えます。失敗条件が1つも無いときは、raceそのものを省いて大丈夫です。

### 2. 勝者はraceの値で受け取り、後処理は外で

#### どの枝が勝ったかで分ける場合
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# どの枝で終わったかを表す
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

    # 勝った枝の値が race の値になる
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

各枝の最後の式をenumの値にすると、勝った枝の値がraceの値になります。ダイアログを閉じる後始末や「次へ」「戻る」の分岐は、raceを抜けてからしてあげてください。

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

片方の枝を`Sleep`にして、両方の枝で同じ型の値を返します。1のRunRoundも同じ形です。

NPCの思考ループのように外部APIを待つ場合は、`race{ 行動; Sleep(Interval*2) }`でタイムアウトを付けて、止まったままになるのを防ぎましょう。

### 3. 長く走る子処理は外から止められるようにする
```verse
using { /Verse.org/Simulation }

# 段階の共通の流れだけを持つ基底。本体は派生の OnBegin
game_phase<public> := class<abstract>:
    # 外から段階を止めるときに Signal する
    EndEvent<public>:event() = event(){}

    # 即時の文脈（ボタンのハンドラなど）から呼べる。すぐ戻る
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

### 5. branchで裏に流す
`branch:`は、関数の中だけで並べたい処理に使います。「N秒後に案内文を消す」のような段階内のサブタイマーに使うと、本体は待機を続けられます。呼び出し元のタスクが終わるかキャンセルされると、自動でキャンセルされます。

branchを書いた関数が先に終わると、「Verse VMを使用」がオフのセッションではそこで止まり、オンのセッションでは呼び出し元のタスクが続く間は動き続けます（v44.10）。サブタイマーが終わる前に関数が戻る可能性がある場合は、`spawn`で始めてください（[ConcurrencyRules](ConcurrencyRules.md)の5）。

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

どの要素が勝ったかを知りたい場合は、`F`を`tuple(?agent, id)`のようにIDも一緒に返すアダプタにしてあげます。

### 7. 知っておきたい決まり
raceは、枝を上から順に開始します。ある枝が中断せずに終わるとその場で決着して、後ろの枝は開始すらされません。最初の「すぐ終わる」事故は、これが原因です。

タイムアウトで`option{V}`と`false`を返すraceは、戻り値の型を`?t`とはっきり書いてください。書かないと`comparable`に広がって、`?`で取り出せなくなります。2の`Cleared`のように、両方の枝の型が揃っていれば問題ありません。

似た名前の`rush`は、負けた枝をキャンセルしないので取り違えないようにしましょう。branchは、関数や呼び出し元のタスクが終わったときに止まることがあるため、最後までやり切る処理にはspawnを使います。loopの本体にbranch / rushを直接書くと、3552になります。

syncには、中断する可能性がある枝が2つ以上必要です（3538）。4の書き方は両方がsuspendsなので大丈夫です。

枝に直接書いた`return`は、関数全体から戻ります。次の書き方はビルドでエラーになります（[ConcurrencyRules](ConcurrencyRules.md)）。

| 書き方 | エラー |
|---|---|
| raceが関数の最後の式 | 3534 |
| loopの中のraceの枝の`break` | 3581 |
| branchの中のreturn / break | 3556 |

枝には書かずに、勝者の値を受け取って外で分岐しましょう。詳しくは[ConcurrencyRules](ConcurrencyRules.md)にまとめています。

## やりがちな失敗
待機関数の失敗側を空にすると、raceがすぐ終わってしまいます。枝の中でHideやSignalをして、ほかの枝の完了条件を満たしてしまうのもよくある失敗です。後始末はraceの外で行ってください（2）。

## 関連
- [ConcurrencyRules](ConcurrencyRules.md)
- [DeferCleanup](DeferCleanup.md)
- [CompileErrorCodes](CompileErrorCodes.md)
