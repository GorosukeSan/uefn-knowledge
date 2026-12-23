# タイムを測って自己ベストを残す

> 要約: アスレやレースで、かかった時間を表示して自己ベストを保存したいときに使います。スタートとゴールのトリガーを置くだけで動く形です。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（コードは型チェックまで。UEFN では動かしていない）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }

# 公開した後は、項目の追加だけができる形にしておく
time_attack_record := class<final><persistable>:
    BestSeconds:float = 0.0

var TimeAttackRecords:weak_map(player, time_attack_record) = map{}

time_attack_device := class(creative_device):

    @editable
    StartTrigger:trigger_device = trigger_device{}

    @editable
    GoalTrigger:trigger_device = trigger_device{}

    @editable
    MessageDevice:hud_message_device = hud_message_device{}

    var StartTimes:[player]float = map{}
    var Subscriptions:[]cancelable = array{}

    TimeText<localizes>(Seconds:int, Tenths:int, Hundredths:int):message = "タイム {Seconds}.{Tenths}{Hundredths} 秒"
    BestText<localizes>(Seconds:int, Tenths:int, Hundredths:int):message = "自己ベスト {Seconds}.{Tenths}{Hundredths} 秒"

    OnBegin<override>()<suspends>:void =
        # 始め直しても前の状態が残らないようにする
        set StartTimes = map{}
        set Subscriptions = array:
            StartTrigger.TriggeredEvent.Subscribe(OnStart)
            GoalTrigger.TriggeredEvent.Subscribe(OnGoal)
            GetPlayspace().PlayerRemovedEvent().Subscribe(Forget)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnStart(MaybeAgent:?agent):void =
        if (Player := player[MaybeAgent?], set StartTimes[Player] = GetSimulationElapsedTime()) {}

    OnGoal(MaybeAgent:?agent):void =
        if (Player := player[MaybeAgent?], Started := StartTimes[Player]):
            Elapsed := GetSimulationElapsedTime() - Started
            # もう一度ゴールを踏んでも記録しない
            Forget(Player)
            Report(Player, Elapsed)

    Report(Player:player, Elapsed:float):void =
        IsBest := logic{Player.IsActive[], IsNewBest[Player, Elapsed]}
        if (IsBest?, set TimeAttackRecords[Player] = time_attack_record{BestSeconds := Elapsed}) {}
        if:
            Total := Round[Elapsed * 100.0]
            Seconds := Quotient[Total, 100]
            Fraction := Mod[Total, 100]
            Tenths := Quotient[Fraction, 10]
            Hundredths := Mod[Fraction, 10]
        then:
            if (IsBest?):
                MessageDevice.Show(Player, BestText(Seconds, Tenths, Hundredths), ?DisplayTime := 3.0)
            else:
                MessageDevice.Show(Player, TimeText(Seconds, Tenths, Hundredths), ?DisplayTime := 3.0)

    # 記録が無いか、記録より速ければ成功する
    IsNewBest(Player:player, Elapsed:float)<reads><decides>:void =
        not SlowerThanRecord[Player, Elapsed]

    SlowerThanRecord(Player:player, Elapsed:float)<reads><decides>:void =
        Record := TimeAttackRecords[Player]
        Elapsed >= Record.BestSeconds

    Forget(Player:player):void =
        var Remaining:[player]float = map{}
        for (Key -> Value : StartTimes, Key <> Player):
            if (set Remaining[Key] = Value) {}
        set StartTimes = Remaining
```

## 全体の流れ
1. スタートで、その人の時刻を`StartTimes`に覚えます。
2. ゴールで引き算して、覚えた時刻はすぐ消します。
3. 自己ベストより速ければ保存し、結果を本人に出します。

計測中の時刻はこのゲームだけのもの、自己ベストは次に遊ぶときも残すもの、と寿命が違うので、入れ物を分けています。

## 解説
### 保存する値と、走っている間の値を分ける
```verse
# 断片
time_attack_record := class<final><persistable>:
    BestSeconds:float = 0.0

var TimeAttackRecords:weak_map(player, time_attack_record) = map{}
```
モジュール直下の`weak_map(player, ...)`は保存データになり、次に遊ぶときも残ります。一方、`StartTimes`はdeviceの普通のmapなので、残りません。保存型は`var`を持てないので、記録を変えるときは新しい値を作って丸ごと入れ直します（[weak_map](../../verse-language/weak_map.md)）。

floatをそのまま使わず型に包んでいるのは、後で項目を足せるようにするためです。

### ゴールしたら、先に時刻を消す
```verse
# 断片
            # もう一度ゴールを踏んでも記録しない
            Forget(Player)
            Report(Player, Elapsed)
```
`Started := StartTimes[Player]`が条件なので、消した後のゴールは何もしません。スタートを通らずにゴールを踏んだ人も同じです。二重の記録を、専用の`logic`を持たずに防げます。

### 新記録かは、保存する前に値で受ける
```verse
# 断片
        IsBest := logic{Player.IsActive[], IsNewBest[Player, Elapsed]}
```
保存と表示の2か所で結果を使います。保存してからもう一度調べると、今の記録と同じタイムになっているので「新記録ではない」に変わります。そのため、書き換える前に1回だけ判定して、`logic`に残します（[logic](../../verse-language/logic.md)）。

`IsActive`を先に置くのは、抜けた人をキーにして保存データに触るとランタイムエラーになるためです。条件は左から調べて、失敗したら後ろは評価されません。

### 「記録が無い」も新記録にする
```verse
# 断片
    IsNewBest(Player:player, Elapsed:float)<reads><decides>:void =
        not SlowerThanRecord[Player, Elapsed]
```
`SlowerThanRecord`は、記録があって、それより速くないときだけ成功します。記録が無ければ1行目の取り出しで失敗するので、`not`を通すと成功になります。「初めて」と「速い」を、分岐を増やさずに1つにまとめられます。同じタイムは更新しません。

書き込みをしないので、指定子は`<reads><decides>`です（[decides](../../verse-language/decides.md)）。

### 書き込みは、条件にまとめて書く
```verse
# 断片
        if (IsBest?, set TimeAttackRecords[Player] = time_attack_record{BestSeconds := Elapsed}) {}
```
`set Map[Key]`は失敗コンテキストが必要です。新記録でないときも、書き込めないときも「何もしない」でよいので、2段にせず1つの条件に並べ、本体は空にしています。`OnStart`の`set StartTimes[Player]`も同じ形です。

### 小数は、整数に直してから表示する
```verse
# 断片
            Total := Round[Elapsed * 100.0]
            Seconds := Quotient[Total, 100]
            Fraction := Mod[Total, 100]
```
floatをそのまま差し込むと桁が長くなるので、100倍して丸め、秒と端数に分けます。端数を`Tenths`と`Hundredths`の2つにしているのは、5.05秒が「5.5」にならないようにするためです。`Round`、`Quotient`、`Mod`は失敗する可能性があるので、`if`の下に縦に並べています。

### 時刻は差で測る
`GetSimulationElapsedTime`の差を取るので、秒を数える`loop`がいりません。何人が同時に走っても、覚えるのは1人1つの時刻だけです。イベントはサーバーの更新の単位で届くため、0.01秒まで表示しても、そこまでの精度があるとは考えないでください（[同フレームの処理順とSleep](../01_VerseLanguage/FrameTimingAndSleep.md)）。

## 置き方
1. このdeviceをレベルに置きます。
2. スタート地点とゴール地点にトリガーを置き、`StartTrigger`と`GoalTrigger`に入れます。
3. HUDメッセージの仕掛けを`MessageDevice`に入れます。

## 「こうしたい」のとき
### 途中でやり直せるようにしたい
```verse
# 断片: class に足し、OnBegin の購読に ResetTrigger を加える（やり直し）
    @editable
    ResetTrigger:trigger_device = trigger_device{}

    OnReset(MaybeAgent:?agent):void =
        if (Player := player[MaybeAgent?]):
            Forget(Player)
```
購読には`ResetTrigger.TriggeredEvent.Subscribe(OnReset)`を足します。落下地点にトリガーを置くと、計測がリセットされます。

### 今いる中の最速を知らせたい
```verse
# 断片: class に足し、Report の最後で呼ぶ。このゲーム中の一番速い人を全員に知らせる
    var SessionBest:?float = false

    LeaderText<localizes>(Player:player):message = "{Player} が今の最速です"

    CheckSessionBest(Player:player, Elapsed:float):void =
        Beaten := logic{Best := SessionBest?, Elapsed >= Best}
        if (not Beaten?):
            set SessionBest = option{Elapsed}
            MessageDevice.Show(LeaderText(Player), ?DisplayTime := 3.0)
```
こちらは保存せず、そのゲーム中だけの記録です。`OnBegin`の先頭に`set SessionBest = false`も足して、始め直したときに前の記録が残らないようにします。`message`に入れた`player`が名前で表示されるかは、UEFNでは未確認です。同じ仕掛けで続けて出すと本人のタイムの表示がすぐ替わることがあるので、気になる場合は`hud_message_device`を分けてください。

## 気をつけること
保存する型は、公開した後に自由に作り変えられません。項目を足す前提で設計してください。条件は[persistable型の要件](../01_VerseLanguage/PersistableTypeRules.md)にまとめています。

`weak_map(player, ...)`は1つの島で使える数に上限があります。詳しくは[weak_mapのキー選び](../01_VerseLanguage/WeakMapScopes.md)を見てください。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルと断片のコード。単体の型チェッカーには保存用の変数の上限が設定されていないため、上限の確認はしていません。
- 未検証: UEFN での動きと、記録が次のセッションに残ること。

## 関連
- [persistable型の要件](../01_VerseLanguage/PersistableTypeRules.md)
- [weak_mapのキー選び](../01_VerseLanguage/WeakMapScopes.md)
