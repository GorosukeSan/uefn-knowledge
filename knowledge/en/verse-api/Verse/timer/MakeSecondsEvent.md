# timer.MakeSecondsEvent

> Summary: Makes an event that is sent once when a [timer](README.md) passes a given time. Use it for points along the way, such as warning five seconds before the end or spawning enemies ten seconds after the start.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

last_spurt_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        Match := timer:
            ReferenceClock := SecondsSinceEpochClock
            EndSeconds := 60.0
        # Five seconds before the end
        Warning := Match.MakeSecondsEvent(5.0, timer_event_anchor.FromTimerEnd)
        defer:
            Warning.Cancel()
        Match.Play()
        Warning.Await()
        Print("last five seconds")
        Match.StopEvent.Await()
        Print("finished")
```

With `FromTimerEnd`, the time is counted back from the end. It stays "five seconds before the end" even if you change `EndSeconds`. There are three ways to count.

| Anchor | Passing `1.0` on a timer from 5 to 0 |
| --- | --- |
| Omitted, or `Absolute` | When the value is 1.0 (four seconds after the start) |
| `FromTimerStart` | One second after the start, when the value is 4.0 |
| `FromTimerEnd` | One second before the end, when the value is 1.0 |

## Behavior and notes
It arrives on the frame after the time has passed, about 0.03 seconds late. The value sent is exactly the time you asked for, so use that value for checks and display (v44.10).

`PlayRate` and `Pause()` apply as usual. At double speed, it arrives in half the real time.

Events that `SetSeconds` jumps over are not sent. One set for exactly the time you land on arrives on the next frame. If you move the timer back and it passes the time again, the event is sent again.

Stopping the timer leaves the event registered. Call `Cancel()` on the event when you are done with it.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4410}
@experimental
# Makes a new event that is signaled when this timer passes `Time`, with `GetSeconds()` exactly `Time` while it is signaled. Such events can be signalled multiple times if the timer is restarted, or a `SetSeconds` call puts the time back again. Events are Signaled regardless of timer direction. `SetSeconds` skips the events it jumps over, and signals the time it lands on at the next update.
MakeSecondsEvent<public>(Time:float)<transacts>:timer_event = external {}

@available {MinUploadedAtFNVersion := 4410}
@experimental
# See `MakeSecondsEvent`, but this overload allows the time to be anchored to the timer's start or end seconds. When anchored, `Time` becomes relative to the anchor and will move dynamically with it if the anchor changes. Positive values for `Time` will define an offset into the timer's range regardless of timer direction or anchor.For example: MakeSecondsEvent(5.0, timer_event_anchor.FromTimerStart) makes an event that will always Signal after the first 5 seconds, even for a timer of `{StartSeconds:=60.0, EndSeconds:=0.0}
MakeSecondsEvent<public>(Time:float, Anchor:timer_event_anchor)<transacts>:timer_event = external {}
```

## Related
- [timer and playable](../../../uefn/01_VerseLanguage/TimerAndPlayable.md)
