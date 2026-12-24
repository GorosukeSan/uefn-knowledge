# timer_device

> 要約: 制限時間のカウントダウンや、かかった時間の計測ができるタイマーです。画面の表示もデバイスが受け持ちます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
「30秒以内にゴールする」のような制限時間を、プレイヤーに見せながら計りたいときに使います。数えるのも表示するのもデバイスなので、Verseからは始める・止めるを呼ぶだけです。

画面に出さず、裏で少し待つだけなら`Sleep`で十分です。Verseにも`timer`がありますが、v44.00では実験的な機能で公開できないため、公開する島ではこのデバイスを使います（[timerとplayable](../../../uefn/01_VerseLanguage/TimerAndPlayable.md)）。

## 使い方
次の例は、ボタンで30秒の挑戦を始めて、ゴールのトリガーに触れたら成功にします。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

time_trial_device := class(creative_device):

    @editable
    StartButton:button_device = button_device{}

    @editable
    GoalTrigger:trigger_device = trigger_device{}

    @editable
    Timer:timer_device = timer_device{}

    @editable
    LimitSeconds:float = 30.0

    var IsRunning:logic = false

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        Timer.SetMaxDuration(LimitSeconds)
        set Subscriptions = array:
            StartButton.InteractedWithEvent.Subscribe(OnStartPressed)
            GoalTrigger.TriggeredEvent.Subscribe(OnGoalReached)
            Timer.FailureEvent.Subscribe(OnFailure)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnStartPressed(Agent:agent):void =
        # 前の挑戦の残り時間を消してから始める
        Timer.Reset()
        Timer.Start()
        set IsRunning = true

    OnGoalReached(MaybeAgent:?agent):void =
        if (IsRunning?):
            # 時計を止めて、成功はこのコードで決める
            Timer.Pause()
            set IsRunning = false
            Print("成功")

    OnFailure(MaybeAgent:?agent):void =
        set IsRunning = false
        Print("失敗")
```

`SetMaxDuration`で長さを決め、`Reset`で頭に戻してから`Start`します。`Reset`を挟んでいるのは、前の挑戦の残り時間を引き継がないためです。始める前にゴールへ触れた人の分で成功にならないよう、挑戦中かどうかは`IsRunning`で覚えています。ゴールしたときは、`Pause`で時計を止めて、成功の処理をその場で行います。

時計は全員で1つなので、1人ずつ挑戦する場合の例です。挑戦中にほかの人がボタンを押すと始めからになり、ゴールもだれが触れても成功になります。

時間切れのときに`SuccessEvent`と`FailureEvent`のどちらが届くかは、詳細パネルの「タイマーが終了すると成功になる」（*Success on Timer End*）で決まります。元の設定では成功の方です。「時間切れは失敗」にしたいこの例では、オフにしておきます。

時計を途中で終わらせる`Complete`もあります。置いたままの設定では、始めてから`Complete`を呼ぶと`SuccessEvent`が1回届きました（v43.12）。

### 残り時間を増やす・減らす
「足す」関数は無いので、読んだ値に足して入れ直します。

```verse
# 残りを 5 秒増やす
Timer.SetActiveDuration(Timer.GetActiveDuration() + 5.0)
```

`SetActiveDuration`が変えるのは今の残りだけで、`SetMaxDuration`で決めた長さは変わりません。演出の間だけ止めるなら、`Pause`と`Resume`を使います。

### 1人ずつ別の時間にする
元の設定では、全員で1つの時間を共有します。この状態では、`GetActiveDuration(Agent)`も全体と同じ値を返しました（v44.00）。詳細パネルの「対象者」（*Applies To*）をプレイヤーごとに変えてから、`Start(Agent)`のように`Agent`を渡す形で呼びます。どちらの設定かは`IsStatePerAgent[]`で調べられます。

## 動きと注意点
- `Reset`が戻す先は、`SetMaxDuration`の長さです。残りを10秒にして始めたタイマーも、`Reset`すると元の60秒に戻りました（v44.00）。毎回10秒で始めたいなら、`SetMaxDuration`の方を10秒にします。
- 無効の間に`Start`を呼んでも、残り時間は減りませんでした（v44.00）。先に`Enable`を呼びます。
- 終わったかどうかは、残り時間ではなくイベントで判断してください。残り10秒で始めて`CompleteForAll`を呼んだときは、`SuccessEvent`が届いた後も、残り時間は0ではなく10秒と読めました（v44.00）。
- イベントが渡すのは`?agent`です。`Start()`で始めたタイマーには「始めた人」がいないことがあるので、`?`で取り出してから使います。
- `SetActiveDuration(秒, Agent)`は、秒が先です。`Agent`が先のほかの関数と順番が違います。

## 宣言
```verse
# Provides a way to keep track of the time something has taken, either for scoreboard purposes, or to trigger actions. It can be configured in several ways, either acting as a countdown to an event that is triggered at the end, or as a stopwatch for an action that needs to be completed before a set time runs out.
timer_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the timer completes or ends with success.
    # Sends the `agent` that activated the timer, if any.
    SuccessEvent<public>:listenable(?agent) = external {}

    # Signaled when the timer completes or ends with failure.
    # Sends the `agent` that activated the timer, if any.
    FailureEvent<public>:listenable(?agent) = external {}

    # Signaled when the timer enters *Urgency Mode*.
    # Sends the `agent` that activated the timer, if any.
    StartUrgencyModeEvent<public>:listenable(?agent) = external {}

    # Enables this device for `Agent`.
    Enable<public>(Agent:agent):void = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device for `Agent`. While disabled this device will not receive signals.
    Disable<public>(Agent:agent):void = external {}

    # Disables this device. While disabled this device will not receive signals.
    Disable<public>():void = external {}

    # Resets the timer back to its base time and stops it for `Agent`.
    (/Fortnite.com/Devices/timer_device:)Reset<public>(Agent:agent):void = external {}

    # Resets the timer back to its base time and stops it.
    (/Fortnite.com/Devices/timer_device:)Reset<public>():void = external {}

    # Resets the timer back to its base time and stops it for all `agent`s.
    ResetForAll<public>(Agent:agent):void = external {}

    # Resets the timer back to its base time and stops it for all `agent`s.
    ResetForAll<public>():void = external {}

    # Starts the timer for `Agent`.
    Start<public>(Agent:agent):void = external {}

    # Starts the timer.
    Start<public>():void = external {}

    # Pauses the timer for `Agent`.
    Pause<public>(Agent:agent):void = external {}

    # Pauses the timer.
    Pause<public>():void = external {}

    # Resumes the timer for `Agent`.
    Resume<public>(Agent:agent):void = external {}

    # Resumes the timer.
    Resume<public>():void = external {}

    # Completes the timer for `Agent`.
    Complete<public>(Agent:agent):void = external {}

    # Completes the timer.
    Complete<public>():void = external {}

    # Starts the timer for all `agent`s.
    StartForAll<public>(Agent:agent):void = external {}

    # Starts the timer for all `agent`s.
    StartForAll<public>():void = external {}

    # Pauses the timer for all `agent`s.
    PauseForAll<public>(Agent:agent):void = external {}

    # Pauses the timer for all `agent`s.
    PauseForAll<public>():void = external {}

    # Resumes the timer for all `agent`s.
    ResumeForAll<public>(Agent:agent):void = external {}

    # Resumes the timer for all `agent`s.
    ResumeForAll<public>():void = external {}

    # Completes the timer for all `agent`s.
    CompleteForAll<public>(Agent:agent):void = external {}

    # Completes the timer for all `agent`s.
    CompleteForAll<public>():void = external {}

    # Saves this device's data for `Agent`.
    Save<public>(Agent:agent):void = external {}

    # Loads this device's saved data for `Agent`.
    Load<public>(Agent:agent):void = external {}

    # Clears this device's saved data for `Agent`.
    ClearPersistenceData<public>(Agent:agent):void = external {}

    # Clears this device's saved data for all `agent`s.
    ClearPersistenceDataForAll<public>(Agent:agent):void = external {}

    # Clears this device's saved data for all `agent`s.
    ClearPersistenceDataForAll<public>():void = external {}

    # Sets the remaining time (in seconds) on the timer, if active, on `Agent`.
    SetActiveDuration<public>(Time:float, Agent:agent):void = external {}

    # Sets the remaining time (in seconds) on the timer, if active. Use this function if the timer is set to use the same time for all `agent`'s.
    SetActiveDuration<public>(Time:float):void = external {}

    # Returns the remaining time (in seconds) on the timer for `Agent`.
    GetActiveDuration<public>(Agent:agent)<transacts>:float = external {}

    # Returns the remaining time (in seconds) on the timer if it is set to be global.
    GetActiveDuration<public>()<transacts>:float = external {}

    # Sets the lap time indicator for `Agent`.
    SetLapTime<public>(Agent:agent):void = external {}

    # Sets the lap time indicator for all `agent`s.
    SetLapTimeForAll<public>(Agent:agent):void = external {}

    # Sets the lap time indicator for all `agent`s.
    SetLapTimeForAll<public>():void = external {}

    # Sets the maximum duration of the timer (in seconds).
    SetMaxDuration<public>(Time:float):void = external {}

    # Returns the maximum duration of the timer (in seconds).
    GetMaxDuration<public>()<transacts>:float = external {}

    # Succeeds if this device is tracking timer state for each individual `agent` independently. Fails if state is being tracked globally for all `agent`'s.
    IsStatePerAgent<public>()<transacts><decides>:void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `SuccessEvent` | `listenable(?agent)` | 成功で終わったときに届く。始めた人がいれば渡す。 |
| `FailureEvent` | `listenable(?agent)` | 失敗で終わったときに届く。始めた人がいれば渡す。 |
| `StartUrgencyModeEvent` | `listenable(?agent)` | 残りわずかの*Urgency Mode*に入ったときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 使えるようにする。 |
| `Disable` | 使えないようにする。無効の間は合図を受け付けない。 |
| `Reset` | 元の長さに戻して止める。 |
| `ResetForAll` | 全員のタイマーを元の長さに戻して止める。 |
| `Start` | タイマーを始める。 |
| `Pause` | 一時停止する。 |
| `Resume` | 止めたところから再開する。 |
| `Complete` | すぐに終わらせる。 |
| `StartForAll` | 全員のタイマーを始める。 |
| `PauseForAll` | 全員のタイマーを一時停止する。 |
| `ResumeForAll` | 全員のタイマーを再開する。 |
| `CompleteForAll` | 全員のタイマーをすぐに終わらせる。 |
| `Save` | `Agent`の分のデータを保存する。 |
| `Load` | `Agent`の保存データを読み込む。 |
| `ClearPersistenceData` | `Agent`の保存データを消す。 |
| `ClearPersistenceDataForAll` | 全員の保存データを消す。 |
| `SetActiveDuration` | 今の残り時間（秒）を設定する。 |
| `GetActiveDuration` | 今の残り時間（秒）を返す。 |
| `SetLapTime` | `Agent`のラップタイムの表示を設定する。 |
| `SetLapTimeForAll` | 全員のラップタイムの表示を設定する。 |
| `SetMaxDuration` | 始めるときの長さ（秒）を設定する。 |
| `GetMaxDuration` | 始めるときの長さ（秒）を返す。 |
| `IsStatePerAgent` | 1人ずつ別の時間なら成功し、全員で共有なら失敗する。 |

## 関連
- [タイムを測って自己ベストを残す](../../../uefn/06_Samples/TimeAttack.md)
- [タイマーの残り時間を変える（learn.gorosuke.net）](https://learn.gorosuke.net/device/progress/timer/)
