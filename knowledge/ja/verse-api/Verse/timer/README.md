# timer

> 要約: 一時停止、倍速、途中への移動ができるタイマーです。数え上げにもカウントダウンにも使えます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使いどころ
ラウンドの残り時間のように、「止める」「延ばす」「速める」がある時間に向いています。決まった秒数を待つだけなら、`Sleep`の方が短く書けます。

`@experimental`なので、公開する島では使えません（v44.10）。公開する島では、[timer_device](../../Fortnite/timer_device/README.md)か、`GetSimulationElapsedTime()`の差で数えます。日付や時刻に合わせたい場合にも使わず、`GetSecondsSinceEpoch()`から計算します。

## 使い方
30秒のカウントダウンに、時間の追加を受け付ける例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

round_countdown_component<public> := class<final_super>(component):
    # 時計を拾った側が、足す秒数を Signal する
    ExtraTimeRequested<public>:event(float) = event(float){}

    OnSimulate<override>()<suspends>:void =
        Countdown := timer:
            ReferenceClock := SecondsSinceEpochClock
            StartSeconds := 30.0
            EndSeconds := 0.0
        Countdown.Play()
        race:
            WaitForEnd(Countdown)
            AcceptExtraTime(Countdown)

    WaitForEnd(Countdown:timer)<suspends>:void =
        Reason := Countdown.StopEvent.Await()
        case (Reason):
            playable_stop_reason.Finished => Print("time is up")
            playable_stop_reason.Explicit => Print("stopped early")
            # 値があとから増える enum なので _ が要る
            _ => Print("stopped")

    AcceptExtraTime(Countdown:timer)<suspends>:void =
        loop:
            ExtraSeconds := ExtraTimeRequested.Await()
            Countdown.SetSeconds(Countdown.GetSeconds() + ExtraSeconds)
            Print("{Countdown.GetRemainingSeconds()} seconds left")
```

`ReferenceClock`には`SecondsSinceEpochClock`を渡します。`StartSeconds`を`EndSeconds`より大きくすると、減っていくタイマーになります。

終わりは`StopEvent`で待ちます。届く値で、時間切れ（`Finished`）と、`Stop()`で止めた場合（`Explicit`）を分けられます。`GetSeconds()`を毎フレーム読んで終点と比べる必要はありません。

途中で知らせたいことがあるなら、残り5秒の警告は[MakeSecondsEvent](MakeSecondsEvent.md)、1秒ごとの表示の更新は[MakeIntervalEvent](MakeIntervalEvent.md)で作ります。

## 動きと注意点
| 操作 | 起きること（v44.00） |
| --- | --- |
| `Pause()` → `Resume()` | 値が止まり、続きから進む |
| 2回目の`Play()` | 最初からやり直す |
| `Stop()` | 値が`StartSeconds`に戻り、`StopEvent`に`Explicit`が届く |
| `Play()`の前の`Stop()`や`Resume()` | 何も起きない。`StopEvent`も届かない |
| `SetSeconds(秒)` | その値へ飛ぶ。止まっていても動いていても使える |

`Play()`はいつも`StartSeconds`から始めます。途中の時刻から始めたいなら、`Play()`のあとで`SetSeconds`を呼びます。

一時停止中も`IsPlaying`は`true`のままです。止まっているかを見るなら`IsPaused`を使います。

`GetRemainingSeconds()`は終点までの残りを返します（v44.10で追加）。`PlayRate`は計算に入りません。2倍速なら、実際に待つ時間は返った値の半分です。数え上げでもカウントダウンでも同じ式で済むので、残りの表示はこちらが向いています。

`EndSeconds`を書かないと`Inf`になり、いつまでも終わりません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# A `playable` timer whose seconds advance from `StartSeconds` toward `EndSeconds`, driven by a `ReferenceClock`, and scaled by `PlayRate`.
# Example usage:
# `TenSecondCountdown := timer{ ReferenceClock:= SecondsSinceEpochClock, StartSeconds := 10.0, EndSeconds := 0.0 }`
# `OneMinuteTimer := timer{ ReferenceClock:= SecondsSinceEpochClock, EndSeconds := 60.0 }
timer<public> := class(clock, playable):
    @editable
    # The clock from which to derive this timer's seconds.
    ReferenceClock<public>:clock

    @editable
    # A scaler applied to each delta-time of the reference clock, each time this timer updates.
    # For example, 0.5 plays at half speed. 2.0 plays at double speed.
    # A positive `PlayRate` progresses the timer toward `EndSeconds`.
    # A negative `PlayRate` progresses the timer away from `EndSeconds`.
    # `Inf` causes the timer to stop at `EndSeconds`.
    # `-Inf` causes the timer to run indefinitely with a `GetSeconds()` of either `-Inf` (when `EndSeconds >= StartSeconds`), or `Inf` (when `EndSeconds < StartSeconds`).
    # `NaN` will yield no valid updates until set to a number again. If set to a number after being `NaN`, the timer will resume as if it were paused while it was `NaN`.
    var PlayRate<public>:float = external {}

    @editable
    # The initial, or starting time this timer should start at.
    # The timer does not stop when the clock's `GetSeconds` eclipses this value.
    # A negative value is supported.
    # `Inf` will update, but will never progress unless explicitly changed to a finite time.
    # `NaN` will yield no valid updates until set to a number again. If set to a number after being `NaN`, the timer will resume as if it were paused while it was `NaN`.
    var StartSeconds<public>:float = external {}

    @editable
    # When the timer's `GetSeconds()` eclipses this value, the timer stops.
    # A negative value is supported.
    # A timer with a non-finite value (`Inf` or `-Inf`) cannot be completed naturally.
    # `NaN` will yield no valid updates until set to a number again. If set to a number after being `NaN`, the timer will resume as if it were paused while it was `NaN`.
    var EndSeconds<public>:float = external {}

    # Sets the timer's position.
    SetSeconds<public>(NewSeconds:float):void = external {}

    @available {MinUploadedAtFNVersion := 4410}
    @experimental
    # Makes a new event that is signaled when this timer passes `Time`, with `GetSeconds()` exactly `Time` while it is signaled. Such events can be signalled multiple times if the timer is restarted, or a `SetSeconds` call puts the time back again. Events are Signaled regardless of timer direction. `SetSeconds` skips the events it jumps over, and signals the time it lands on at the next update.
    MakeSecondsEvent<public>(Time:float)<transacts>:timer_event = external {}

    @available {MinUploadedAtFNVersion := 4410}
    @experimental
    # See `MakeSecondsEvent`, but this overload allows the time to be anchored to the timer's start or end seconds. When anchored, `Time` becomes relative to the anchor and will move dynamically with it if the anchor changes. Positive values for `Time` will define an offset into the timer's range regardless of timer direction or anchor.For example: MakeSecondsEvent(5.0, timer_event_anchor.FromTimerStart) makes an event that will always Signal after the first 5 seconds, even for a timer of `{StartSeconds:=60.0, EndSeconds:=0.0}
    MakeSecondsEvent<public>(Time:float, Anchor:timer_event_anchor)<transacts>:timer_event = external {}

    @available {MinUploadedAtFNVersion := 4410}
    @experimental
    # Makes a new event that is signaled at a regular `Interval` seconds interval, starting at `BeginTime` and ending at `EndTime`. This timer's `GetSeconds()` will report precisely when the event is signaled.
    # `BeginTime` and `EndTime` are measured from their respective anchors, where positive values define an offset into the timer's range (the same as `MakeSecondsEvent`). If `EndTime` < `BeginTime`, the interval is defined starting at `BeginTime` the backwards every `Interval` seconds until `EndTime`. If `BeginTime` is infinite the times are instead the multiples of `Interval`, around 0.0. For example, an interval for the last 3 seconds of any timer, use:   MakeIntervalEvent(?Interval:=1.0,
    #     ?BeginTime:=3.0, ?BeginAnchor:=timer_event_anchor.FromTimerEnd,
    #     ?EndTime:=0.0, ?EndAnchor:=timer_event_anchor.FromTimerEnd)
    # Nothing is signaled if `Interval` is negative or infinite, or if any parameter is NaN.
    MakeIntervalEvent<public>(?Interval:float, ?BeginTime:float = external {}, ?BeginAnchor:timer_event_anchor = external {}, ?EndTime:float = external {}, ?EndAnchor:timer_event_anchor = external {})<transacts>:timer_event = external {}

    # Returns the current position of the timer.
    # If the timer is stopped or has never played, the value is `StartSeconds`.
    GetSeconds<override><final>()<reads>:float = external {}

    @available {MinUploadedAtFNVersion := 4410}
    # Returns the number of seconds remaining before this timer reaches EndSeconds, accounting for play direction but not PlayRate.If GetSeconds() is beyond EndSeconds in the direction of (StartSeconds -> EndSeconds), a negative value will be returned.
    GetRemainingSeconds<final><public>()<reads>:float = external {}

    # Begin updating from the starting state. Subsequent calls to `Play()` will restart.
    Play<override>():void = external {}

    # Pause updating. Calling `Pause()` when `IsPaused = true` does nothing.
    Pause<override>():void = external {}

    # Resume updating. Calling `Resume()` when `IsPaused = false` does nothing.
    Resume<override>():void = external {}

    # Pause, and reset to the initial state.
    # Passes the `Explicit` reason to the `StopEvent`.
    # Does nothing if `not IsPlaying`.
    Stop<override>():void = external {}
```

## フィールド
| フィールド | 説明 |
| --- | --- |
| `ReferenceClock` `@editable` | もとにする時計。`SecondsSinceEpochClock`を渡します。省略できません |
| `PlayRate` `@editable` | 進む速さの倍率。デフォルトは1.0。負の値では終点から離れていきます |
| `StartSeconds` `@editable` | 始まりの秒。デフォルトは0.0 |
| `EndSeconds` `@editable` | 終わりの秒。デフォルトは`Inf` |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetSeconds` | 指定した秒へ飛びます |
| [MakeSecondsEvent](MakeSecondsEvent.md) | 決めた時刻を通ったときに知らせるイベントを作ります |
| [MakeIntervalEvent](MakeIntervalEvent.md) | 一定の間隔で知らせるイベントを作ります |
| `GetSeconds` | 今の値を返します。止まっていれば`StartSeconds`です |
| `GetRemainingSeconds` | `EndSeconds`までの残りを返します。越えていると負の値です |
| `Play` | 最初から動かします |
| `Pause` | 一時停止します |
| `Resume` | 一時停止した所から続けます |
| `Stop` | 止めて、最初の値に戻します |

## 関連
- [timerとplayable](../../../uefn/01_VerseLanguage/TimerAndPlayable.md)
