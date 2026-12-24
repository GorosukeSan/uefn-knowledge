# timer_event

> Summary: The event returned by a timer's [MakeSecondsEvent](../timer/MakeSecondsEvent.md) and [MakeIntervalEvent](../timer/MakeIntervalEvent.md). You cannot create one yourself.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

Use it like any other [event](../event/README.md): wait with `Await()` or register a function with `Subscribe()`. The value you receive is the timer's time at that moment.

## Two things to clean up
Calling `Cancel()` on the value returned by `Subscribe` stops only that function. `Cancel()` on the event itself removes it from the timer, and nobody receives it any more.

It stays registered when the timer stops. If you `Play()` the same timer again every round, either create the event once and reuse it, or `Cancel()` it at the end of each round and make a new one.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

halfway_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        RoundTimer := timer:
            ReferenceClock := SecondsSinceEpochClock
            EndSeconds := 20.0
        # Create it once and reuse it for three rounds
        Halfway := RoundTimer.MakeSecondsEvent(10.0)
        defer:
            Halfway.Cancel()
        for (RoundNumber := 1..3):
            RoundTimer.Play()
            Halfway.Await()
            Print("round {RoundNumber}: halfway")
            RoundTimer.StopEvent.Await()
```

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4410}
@experimental
# Represents an event that is created through either `timer.MakeSecondsEvent` or `timer.MakeIntervalEvent`, to be triggered when the requisite time is reached.Such events provide the precise time of the timer (synchronized with `timer.GetSeconds()` at the point of `Signal`), and are both `cancelable` and `listenable`.
# Cancelling stops further signals. Events remain registered with a timer until canceled, even after a timer is stopped.
timer_event<public> := class<abstract><internal>(cancelable, event(float)):
    # Stop this event from being signaled any more.
    Cancel<override>()<transacts>:void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Cancel` | Removes it from the timer so it is no longer sent |
