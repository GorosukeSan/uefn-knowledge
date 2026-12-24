# timer.MakeIntervalEvent

> Summary: Makes an event that is sent at a regular interval while a [timer](README.md) is running. Use it, for example, to update a remaining-time display every second.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

second_display_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        Countdown := timer:
            ReferenceClock := SecondsSinceEpochClock
            StartSeconds := 10.0
            EndSeconds := 0.0
        EverySecond := Countdown.MakeIntervalEvent(?Interval := 1.0)
        Subscription := EverySecond.Subscribe(ShowSeconds)
        defer:
            Subscription.Cancel()
            EverySecond.Cancel()
        Countdown.Play()
        Countdown.StopEvent.Await()

    ShowSeconds(Seconds:float):void =
        Print("{Seconds} seconds left")
```

Unlike a `Sleep(1.0)` loop, it follows the timer when it is paused or sped up, and the value it sends is exactly 1.0, 2.0 and so on. You do not have to round anything for display.

To limit the range, pass `?BeginTime` and `?EndTime`. With `?BeginAnchor` and `?EndAnchor` you choose whether each is counted from the start or from the end.

## Behavior and notes
It is sent once right after playback starts and once when the end is reached (v44.10). A timer from 0 to 6 with an interval of 1.0 sends it seven times, for 0 through 6. Deciding by the value you receive is safer than counting calls.

It arrives on the frame after the time has passed, about 0.03 seconds late.

A negative or infinite `Interval` gives you an event that never arrives, without any error.

As with [MakeSecondsEvent](MakeSecondsEvent.md), it stays registered after the timer stops. Call `Cancel()` on the event as well as on the value returned by `Subscribe`.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4410}
@experimental
# Makes a new event that is signaled at a regular `Interval` seconds interval, starting at `BeginTime` and ending at `EndTime`. This timer's `GetSeconds()` will report precisely when the event is signaled.
# `BeginTime` and `EndTime` are measured from their respective anchors, where positive values define an offset into the timer's range (the same as `MakeSecondsEvent`). If `EndTime` < `BeginTime`, the interval is defined starting at `BeginTime` the backwards every `Interval` seconds until `EndTime`. If `BeginTime` is infinite the times are instead the multiples of `Interval`, around 0.0. For example, an interval for the last 3 seconds of any timer, use:   MakeIntervalEvent(?Interval:=1.0,
# ?BeginTime:=3.0, ?BeginAnchor:=timer_event_anchor.FromTimerEnd,
# ?EndTime:=0.0, ?EndAnchor:=timer_event_anchor.FromTimerEnd)
# Nothing is signaled if `Interval` is negative or infinite, or if any parameter is NaN.
MakeIntervalEvent<public>(?Interval:float, ?BeginTime:float = external {}, ?BeginAnchor:timer_event_anchor = external {}, ?EndTime:float = external {}, ?EndAnchor:timer_event_anchor = external {})<transacts>:timer_event = external {}
```
