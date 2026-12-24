# timer

> Summary: A timer you can pause, speed up and move to any point. It counts up or down.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## When to use it
It suits time that can be stopped, extended or sped up, such as the time left in a round. If you only need to wait a fixed number of seconds, `Sleep` is shorter.

It is `@experimental`, so it cannot be used in a published island (v44.10). For those, use [timer_device](../../Fortnite/timer_device/README.md) or the difference of `GetSimulationElapsedTime()`. Do not use it to follow a date or time of day either; compute that from `GetSecondsSinceEpoch()`.

## How to use it
This is a 30-second countdown that accepts extra time.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

round_countdown_component<public> := class<final_super>(component):
    # Whoever picks up a clock signals the seconds to add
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
            # More values may be added to this enum, so _ is required
            _ => Print("stopped")

    AcceptExtraTime(Countdown:timer)<suspends>:void =
        loop:
            ExtraSeconds := ExtraTimeRequested.Await()
            Countdown.SetSeconds(Countdown.GetSeconds() + ExtraSeconds)
            Print("{Countdown.GetRemainingSeconds()} seconds left")
```

Pass `SecondsSinceEpochClock` as `ReferenceClock`. When `StartSeconds` is greater than `EndSeconds`, the timer counts down.

Wait for the end with `StopEvent`. The value it sends tells you whether time ran out (`Finished`) or someone called `Stop()` (`Explicit`). There is no need to compare `GetSeconds()` with the end every frame.

To be notified on the way, use [MakeSecondsEvent](MakeSecondsEvent.md) for something like a five-second warning and [MakeIntervalEvent](MakeIntervalEvent.md) for updating a display every second.

## Behavior and notes
| Operation | What happens (v44.00) |
| --- | --- |
| `Pause()` then `Resume()` | The value stops, then continues from there |
| A second `Play()` | Starts over from the beginning |
| `Stop()` | The value returns to `StartSeconds` and `StopEvent` sends `Explicit` |
| `Stop()` or `Resume()` before `Play()` | Nothing happens, and `StopEvent` is not sent |
| `SetSeconds(seconds)` | Jumps to that value, whether it is running or not |

`Play()` always begins at `StartSeconds`. To begin partway through, call `SetSeconds` after `Play()`.

`IsPlaying` stays `true` while paused. Look at `IsPaused` to see whether it is stopped for now.

`GetRemainingSeconds()` returns what is left until the end (added in v44.10). It ignores `PlayRate`: at double speed, the actual wait is half the returned value. It works the same way counting up or down, which makes it convenient for showing the time left.

If you leave out `EndSeconds`, it is `Inf` and the timer never finishes.

## Declaration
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

## Fields
| Field | Description |
| --- | --- |
| `ReferenceClock` `@editable` | The clock it is based on. Pass `SecondsSinceEpochClock`. Required |
| `PlayRate` `@editable` | Speed multiplier, 1.0 by default. Negative values move away from the end |
| `StartSeconds` `@editable` | Starting value in seconds, 0.0 by default |
| `EndSeconds` `@editable` | End value in seconds, `Inf` by default |

## Functions
| Function | Description |
| --- | --- |
| `SetSeconds` | Jumps to the given value |
| [MakeSecondsEvent](MakeSecondsEvent.md) | Makes an event sent when a given time is passed |
| [MakeIntervalEvent](MakeIntervalEvent.md) | Makes an event sent at a regular interval |
| `GetSeconds` | Returns the current value, or `StartSeconds` when stopped |
| `GetRemainingSeconds` | Returns the seconds left until `EndSeconds`. Negative when past it |
| `Play` | Starts from the beginning |
| `Pause` | Pauses |
| `Resume` | Continues from where it was paused |
| `Stop` | Stops and returns to the starting value |

## Related
- [timer and playable](../../../uefn/01_VerseLanguage/TimerAndPlayable.md)
