# 倒した数の連続ボーナス

> 要約: 倒されずに続けて倒すほど点が増え、倒されたら0に戻る「連続撃破ボーナス」を作りたいときに使います。復帰した後も、撃破の通知を受け取り続けます。
> 対象: UEFN v44.10

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Game }
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 連続が伸びたときに知らせる内容
streak_result<public> := struct:
    Player<public>:player
    Count<public>:int
    Points<public>:int

# 1 人分の連続数とサブスクライブ
player_streak := class:
    Owner:elimination_streak_component
    Player:player
    var Count:int = 0
    var Character:?fort_character = false
    var Subscription:?cancelable = false

    # 前と同じ fort_character なら、サブスクライブはそのまま続ける
    Watch(NewCharacter:fort_character):void =
        if (not Character? = NewCharacter):
            Stop()
            set Character = option{NewCharacter}
            NewSubscription := NewCharacter.EliminatedEvent().Subscribe(OnEliminated)
            set Subscription = option{NewSubscription}

    Stop():void =
        if (Active := Subscription?):
            Active.Cancel()
        set Subscription = false
        set Character = false

    OnEliminated(Result:elimination_result):void =
        set Count = 0
        Owner.CreditEliminator(Player, Result)

# シーンに 1 つ置く
elimination_streak_component<public> := class<final_super>(component):
    # 1 人倒したときの点
    @editable
    BasePoints<public>:int = 100

    # 連続が 1 伸びるごとに足す点
    @editable
    BonusPerStep<public>:int = 50

    # 上乗せする段数の上限
    @editable
    MaxBonusSteps<public>:int = 5

    # 参加・退出・体の入れ替わりを調べる間隔（秒）
    @editable
    CheckSeconds<public>:float = 0.5

    var Streaks<private>:[player]player_streak = map{}
    StreakSignal<private>:event(streak_result) = event(streak_result){}

    # 連続が伸びるたびに知らせる。得点や表示はここから作る
    StreakEvent<public>():listenable(streak_result) =
        StreakSignal

    OnSimulate<override>()<suspends>:void =
        loop:
            if (Playspace := Entity.GetPlayspaceForEntity[]):
                Refresh(Playspace.GetPlayers())
            # 負の値だと待たずに回り続けるので、下限を 0 にする
            Sleep(Max(CheckSeconds, 0.0))

    OnEndSimulation<override>():void =
        for (Streak : Streaks):
            Streak.Stop()
        set Streaks = map{}
        (super:)OnEndSimulation()

    # 今いる人の分だけを残し、体が取れた人からサブスクライブする
    Refresh<private>(Players:[]player):void =
        var Next:[player]player_streak = map{}
        for (Player : Players):
            Streak := Streaks[Player] or player_streak{Owner := Self, Player := Player}
            if (Character := Player.GetFortCharacter[]):
                Streak.Watch(Character)
            if (set Next[Player] = Streak) {}
        for (Player -> Streak : Streaks, not Next[Player]):
            Streak.Stop()
        set Streaks = Next

    # 倒された人の player_streak から呼ばれる。倒した人がいれば連続を伸ばす
    CreditEliminator<internal>(Fallen:player, Result:elimination_result):void =
        if:
            Eliminator := Result.EliminatingCharacter?
            Scorer := player[Eliminator.GetAgent[]]
            Scorer <> Fallen
        then:
            AddStreak(Scorer)

    AddStreak<private>(Scorer:player):void =
        if (Streak := Streaks[Scorer]):
            set Streak.Count += 1
            Points := GetPoints(Streak.Count)
            Print("{Streak.Count} 連続: {Points} 点")
            StreakSignal.Signal(streak_result{Player := Scorer, Count := Streak.Count, Points := Points})

    GetPoints<private>(Count:int):int =
        BasePoints + Min(Count - 1, MaxBonusSteps) * BonusPerStep
```

## 全体の流れ
1. 一定の間隔で今いる人を調べ、1人に1つ`player_streak`を用意します。
2. キャラクターが取れた人から、`EliminatedEvent`をサブスクライブします。
3. 誰かが倒されたら、その人の連続を0に戻します。
4. 倒した人がいれば、その人の連続を1つ伸ばし、点を計算して`StreakEvent`で知らせます。

「倒した」という通知を、倒した側で待っているのではありません。`EliminatedEvent`は倒された側のキャラクターに届き、中身に「誰が倒したか」が入っています。1回の通知で、片方を0に戻し、もう片方を伸ばします。

## 解説
### 復帰してもサブスクライブは続く
```verse
        if (not Character? = NewCharacter):
            Stop()
            set Character = option{NewCharacter}
```
復帰すると、キャラクターのentityは別の物になります。一方、`fort_character`は同じ物のままで、`EliminatedEvent`のサブスクライブも続きます（[人に物をくっつける](../02_SceneGraphDesign/PlayerEntity.md)）。そのため、復帰のたびにサブスクライブし直すと、1回倒されただけで通知が2回届きます。

そこで、前と同じ`fort_character`なら何もしません。違う物が返ってきたときは、`Stop`で古いサブスクライブを解除してから新しい方をサブスクライブします。どちらの場合も、サブスクライブはいつも1人に1つです。

まだサブスクライブしていないときは`Character?`が失敗するので、`not`の条件が成り立ち、初めてのサブスクライブに進みます。

### 参加した直後に取れなかった人は、次の確認で調べ直す
```verse
            if (Character := Player.GetFortCharacter[]):
                Streak.Watch(Character)
```
参加した瞬間は、キャラクターがまだ取れないことがあります。参加の通知で1回だけサブスクライブする作りだと、そこで失敗した人はずっと数えられません。定期的に調べ直していれば、取れるようになった次の確認でサブスクライブできます。

この`if`は`for`の条件にまとめません。キャラクターが取れない人も、`Next`には残す必要があるからです。条件に入れると本体が丸ごと飛ばされ、たまたま取れなかった人の連続が消えてしまいます。

### 抜けた人は、サブスクライブを解除してから外す
```verse
        for (Player -> Streak : Streaks, not Next[Player]):
            Streak.Stop()
        set Streaks = Next
```
`Next`は今いる人だけで作った新しいmapです。前のmapにいて`Next`にいない人が、抜けた人になります。mapから外すだけではサブスクライブが残るので、先に`Stop`を呼びます。

### 誰の通知かは、受け取る側に持たせる
```verse
    OnEliminated(Result:elimination_result):void =
        set Count = 0
        Owner.CreditEliminator(Player, Result)
```
1人に1つの`player_streak`のメソッドをサブスクライブしているので、「誰が倒されたか」は自分の`Player`で分かります。連続数・サブスクライブ・見ているキャラクターを同じclassに入れておけば、3つのmapを別々にそろえる手間もありません。

### 点が入る条件は、1つのifに並べる
```verse
        if:
            Eliminator := Result.EliminatingCharacter?
            Scorer := player[Eliminator.GetAgent[]]
            Scorer <> Fallen
        then:
```
`EliminatingCharacter`は、環境のダメージなどで倒れたときは`false`です。2行目はAIのキャラクターを外し、3行目は自分のダメージで倒れた場合を外します。どれも「点を付けない」で同じ扱いなので、まとめています。

一方、連続を0に戻す`set Count = 0`は、この条件の外にあります。落下で倒れても、連続は切れます。

### 上乗せには上限を付ける
```verse
        BasePoints + Min(Count - 1, MaxBonusSteps) * BonusPerStep
```
デフォルトの値だと、100、150、200と増えて、6人目からは350のままです。上限が無いと、強い人が1人いるだけで追いつけない差になります。

## 置き方
1. シーンにentityを1つ置き、`elimination_streak_component`を付けます。場所はどこでも大丈夫です。
2. `BasePoints`、`BonusPerStep`、`MaxBonusSteps`を入れます。
3. 点をためる処理は入っていません。`StreakEvent`をサブスクライブして、`Points`を得点の仕組みに足してください。

## 「こうしたい」のとき
### 連続数を本人の画面に出したい
`using { /Fortnite.com/Devices }`を足して、同じentityにこのcomponentも付けます。`MessageDevice`にはHUDメッセージの仕掛けを入れます。

```verse
# elimination_streak_component と同じ entity に付ける
streak_notice_component<public> := class<final_super>(component):
    @editable
    MessageDevice<public>:hud_message_device

    var Subscriptions<private>:[]cancelable = array{}

    StreakText<localizes><private>(Count:int, Points:int):message = "{Count} 連続 +{Points}"

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Streak := Entity.GetComponent[elimination_streak_component]):
            set Subscriptions = array{Streak.StreakEvent().Subscribe(OnStreak)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnStreak<private>(Result:streak_result):void =
        MessageDevice.Show(Result.Player, StreakText(Result.Count, Result.Points), ?DisplayTime := 2.0)
```
得点をためる場合も形は同じです。`OnStreak`の中で、`Result.Player`の得点に`Result.Points`を足します。

### 間が空いたら切れるようにしたい
「10秒以内に続けて倒したら」というルールは、前に倒した時刻を覚えておけば作れます。

```verse
    # player_streak に足す
    var LastTime:float = 0.0

    # 前の撃破から間が空いていたら、1 から数え直す
    Extend(ChainSeconds:float):void =
        Now := GetSimulationElapsedTime()
        if (Now - LastTime > ChainSeconds):
            set Count = 0
        set Count += 1
        set LastTime = Now

    # elimination_streak_component に足す
    @editable
    ChainSeconds<public>:float = 10.0

    # AddStreak の set Streak.Count += 1 を差し替える
            Streak.Extend(ChainSeconds)
```
時間が来た瞬間に0へ戻すのではなく、次に倒したときに間を調べます。人ごとのタイマーを動かさずに済みます。

### 味方を倒しても伸びないようにしたい
`using { /Fortnite.com/Teams }`を足して、`CreditEliminator`の条件に1行加えます。

```verse
            # Scorer <> Fallen の次に足す
            not IsSameTeam[Scorer, Fallen]

    IsSameTeam<private>(A:player, B:player)<transacts><decides>:void =
        Teams := Entity.GetPlayspaceForEntity[].GetTeamCollection()
        Teams.GetTeam[A] = Teams.GetTeam[B]
```

### ラウンドごとに0へ戻したい
```verse
    # 全員の連続を 0 に戻す。ラウンドの切れ目に外から呼ぶ
    ResetAll<public>():void =
        for (Streak : Streaks):
            set Streak.Count = 0
```
ラウンド開始の受け取り方は[プレイヤーの参加と、ラウンドの開始・終了の処理](../04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)を見てください。

## 気をつけること
- クラスの変更や手動のリスポーンが、撃破として届くことがあります。遊んでいる途中でクラスを変える島では、連続がそこで切れます（[撃破・リスポーン・観戦と終了判定](../04_Gameplay_Platform/EliminationRespawnAndEndCondition.md)の8）。
- 2人が相打ちになると、先に倒れた人は0に戻った後で1つ伸びるので、1が残ります。
- キャラクターが取れるようになってからサブスクライブが始まるまでに、`CheckSeconds`ぶんの間があくことがあります。その間に倒された分は数えません。
- 数えるのは、プレイヤーを倒したときだけです。NPCを倒した数も入れたい場合は、[敵をウェーブごとに出し、倒し切ったら次へ進む](WaveSpawner.md)のようにスポナーの`EliminatedEvent`をサブスクライブします。
- 続けて倒した数ではなく、決めた点に先に届いた人を勝ちにするなら[先に決めた点を取った人の勝ちにする](RoundScore.md)を使ってください。

## 関連
- [撃破・リスポーン・観戦と終了判定](../04_Gameplay_Platform/EliminationRespawnAndEndCondition.md)
- [EliminatedEvent](../../verse-api/Fortnite/fort_character/EliminatedEvent.md)
- [Subscribeのcancelable管理](../01_VerseLanguage/SubscriptionLifecycle.md)
