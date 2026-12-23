# 先に決めた点を取った人の勝ちにする

> 要約: 「5点先取で勝ち」のようなルールを作りたいときに使います。人ごとに点を数え、目標に届いた人でゲームを終わらせます。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（コードは型チェックまで。UEFN では動かしていない）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }

round_score_device := class(creative_device):

    # 鳴らした人に 1 点入るトリガー
    @editable
    ScoreTrigger:trigger_device = trigger_device{}

    @editable
    EndGameDevice:end_game_device = end_game_device{}

    @editable
    MessageDevice:hud_message_device = hud_message_device{}

    @editable
    TargetScore:int = 5

    var Scores:[player]int = map{}
    var Finished:logic = false
    var Subscriptions:[]cancelable = array{}

    ScoreText<localizes>(Score:int, Target:int):message = "得点 {Score} / {Target}"

    OnBegin<override>()<suspends>:void =
        # 始め直しても前の状態が残らないようにする
        set Scores = map{}
        set Finished = false
        set Subscriptions = array:
            ScoreTrigger.TriggeredEvent.Subscribe(OnTriggered)
            GetPlayspace().PlayerRemovedEvent().Subscribe(OnPlayerRemoved)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnTriggered(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            AddScore(Agent)

    AddScore(Agent:agent):void =
        # 勝ちが決まった後の加点は無視する
        if (not Finished?, Player := player[Agent]):
            NewScore := (Scores[Player] or 0) + 1
            if (set Scores[Player] = NewScore):
                MessageDevice.Show(Player, ScoreText(NewScore, TargetScore), ?DisplayTime := 2.0)
            if (NewScore >= TargetScore):
                set Finished = true
                EndGameDevice.Activate(Player)

    OnPlayerRemoved(Player:player):void =
        var Remaining:[player]int = map{}
        for (Key -> Value : Scores, Key <> Player):
            if (set Remaining[Key] = Value) {}
        set Scores = Remaining
```

## 全体の流れ
1. 開始時に、得点のトリガーと退出のイベントを購読します。
2. トリガーが鳴ると`AddScore`が点を1つ足して、本人の画面に出します。
3. 目標に届いたら`Finished`を立てて、終了の仕掛けを動かします。

「誰のきっかけで点が入るか」と「点の入れ方」を分けているのは、きっかけを差し替えやすくするためです。`AddScore`は`agent`を受け取るだけなので、撃破で点を入れる形に変えても、そのまま使えます。

## 解説
### `?agent`は入口で外す
```verse
# 断片
    OnTriggered(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            AddScore(Agent)
```
`TriggeredEvent`は`listenable(?agent)`で、誰にも起動されなかったときは`false`が届きます。`?agent`を外すのは受け口の仕事にして、`AddScore`には必ずいる人だけを渡します。

### 無視する条件は、1つの`if`にまとめる
```verse
# 断片
        if (not Finished?, Player := player[Agent]):
```
勝ちが決まった後と、人間でない`agent`は、どちらも「何もしない」です。外れたときの扱いが同じなので、ネストせずに並べています。

`Finished`が無いと、勝った人がもう一度トリガーを鳴らしたり、別の人が続けて目標に届いたりしたときに、終了の処理がもう一度走ります。

### 初めての1点も、同じ式で足す
```verse
# 断片
            NewScore := (Scores[Player] or 0) + 1
```
まだ点の無い人の`Scores[Player]`は失敗し、`or`の右の0が使われます。右が失敗しない値なので、式全体も失敗せず、`if`の外にそのまま書けます（[or](../../verse-language/or.md)）。

括弧は省けません。`or`は`+`より後に結びつくので、`Scores[Player] or 0 + 1`は「記録があればその値、無ければ1」になります。エラーは出ないまま、点が1から増えなくなります。

### 書き込みと勝ちの判定は、まとめない
```verse
# 断片
            if (set Scores[Player] = NewScore):
                MessageDevice.Show(Player, ScoreText(NewScore, TargetScore), ?DisplayTime := 2.0)
            if (NewScore >= TargetScore):
```
2つを1つの条件に並べると、目標に届かないときに条件全体が失敗し、直前の`set`が巻き戻ります。点がいつまでもたまりません。`set Map[Key]`は失敗コンテキストに書く必要がありますが、それは「ほかの条件と一緒にする」という意味ではありません（[failure](../../verse-language/failure.md)）。

表示のほうは、書けたときだけ出すので内側に置いています。

### 終了の仕掛けは、旗を立ててから呼ぶ
```verse
# 断片
                set Finished = true
                EndGameDevice.Activate(Player)
```
`Activate`は効果指定の無い関数で、失敗コンテキストの中では呼べません。そのため条件には並べず、`then`の中で呼びます。先に`Finished`を立てておけば、呼んだ後に何かが届いても、点は増えません（[end_game_device.Activate](../../verse-api/Fortnite/end_game_device/Activate.md)）。

### 抜けた人は、残す分で作り直して外す
```verse
# 断片
        for (Key -> Value : Scores, Key <> Player):
            if (set Remaining[Key] = Value) {}
```
抜けた人の点が増えることはもう無いので、残しても勝敗は変わりません。それでも消すのは、入れ替わりの多い島で、いない人のキーがmapにたまり続けるのを避けるためです。キーを1つだけ消す書き方は無いので、残す人を条件で選んで写します（[map](../../verse-language/map.md)）。

## 置き方
1. このdeviceをレベルに置きます。
2. 得点の条件にするトリガーを置いて`ScoreTrigger`に入れます。
3. ゲーム終了の仕掛けを`EndGameDevice`、HUDメッセージを`MessageDevice`に入れます。
4. `TargetScore`を決めます。

## 「こうしたい」のとき
### 敵を倒した数で得点にしたい
この断片には`using { /Fortnite.com/Characters }`と`using { /Fortnite.com/Game }`の追加が必要です。
```verse
# 断片: class に足し、OnBegin の set Subscriptions の後で SubscribeCharacters() を呼ぶ（倒した数で得点）
    SubscribeCharacters():void =
        for (Player : GetPlayspace().GetPlayers(), Character := Player.GetFortCharacter[]):
            set Subscriptions += array{Character.EliminatedEvent().Subscribe(OnEliminated)}

    OnEliminated(Result:elimination_result):void =
        if (Character := Result.EliminatingCharacter?, Character <> Result.EliminatedCharacter, Agent := Character.GetAgent[]):
            AddScore(Agent)
```
開始時にいる人のキャラクターを購読する形です。`for`の条件に`GetFortCharacter[]`を置いているので、キャラクターがまだ無い人は本体に入らず、そのまま次の人に進みます。途中から入る人も数えたい場合は、`PlayerAddedEvent`で、入った人の分だけ購読を足してください。`SubscribeCharacters()`をもう一度呼ぶと、前からいる人が二重に購読されて2点ずつ入ります。

### チーム戦にしたい
この断片には`using { /Fortnite.com/Teams }`の追加が必要です。
```verse
# 断片: 得点をチームで持つ。AddScore を差し替える
    var TeamScores:[team]int = map{}

    AddScore(Agent:agent):void =
        if (not Finished?, Team := GetPlayspace().GetTeamCollection().GetTeam[Agent]):
            NewScore := (TeamScores[Team] or 0) + 1
            if (set TeamScores[Team] = NewScore) {}
            if (NewScore >= TargetScore):
                set Finished = true
                EndGameDevice.Activate(Agent)
```
点を持つキーを人からチームに変えただけです。`OnBegin`の先頭で`Scores`を戻している行も、`set TeamScores = map{}`に変えてください。

## 気をつけること
途中参加の直後は、キャラクターがまだ取れないことがあります。倒した数で得点にする場合は、[プレイヤー参加とラウンド境界のライフサイクル](../04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)も読んでおいてください。

点と`Finished`は`OnBegin`の先頭で戻しています。ラウンドをまたいで点を持ち越したい場合は、`Scores`を戻す行を外してください。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルと断片のコード。
- 未検証: UEFN での動き。

## 関連
- [プレイヤー退出・途中退出の後始末](../04_Gameplay_Platform/PlayerLeaveCleanup.md)
- [人数がそろったら開始](CountdownStart.md)
