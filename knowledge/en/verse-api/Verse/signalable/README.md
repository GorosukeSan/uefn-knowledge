# signalable

> Summary: The common type of everything you can `Signal`. Your own `event` qualifies.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## When to use it
Use it as the parameter type of code that only sends. If you pass an `event(int)` as it is, the function could also wait for it or subscribe to it. `signalable(int)` states in the type that this side sends. Pass [listenable](../listenable/README.md) to the receiving side and the roles are cleanly separated.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

countdown_component<public> := class<final_super>(component):
    SecondsLeft<private>:event(int) = event(int){}

    OnSimulate<override>()<suspends>:void =
        branch:
            ShowSeconds(SecondsLeft)
        CountDown(SecondsLeft, 10)

    # The sender
    CountDown(Output:signalable(int), From:int)<suspends>:void =
        for (Passed := 0..From):
            Output.Signal(From - Passed)
            Sleep(1.0)

    # The receiver
    ShowSeconds(Input:listenable(int))<suspends>:void =
        loop:
            Seconds := Input.Await()
            Print("{Seconds}")
```

What happens on a signal, and in which order waiting code and registered functions run, is described in [event.Signal](../event/Signal.md).

## Declaration
```verse
# A parametric interface implemented by events with a `payload` that can be signaled.
# Can be used with `awaitable`, `subscribable`, or both (see: `listenable`).
signalable<native><public>(payload:type) := interface:
    (/Verse.org/Verse/signalable:)Verse_signalable_Variance<private>(:payload):tuple() = external {}

    # Concurrently resumes the tasks waiting for this event in `awaitable.Await` and synchronously invokes any callbacks added to this event by `subscribable.Subscribe`.
    Signal<native_callable><public>(Val:payload):void
```

## Functions
| Function | Description |
| --- | --- |
| `Signal` | Sends a value to waiting code and registered functions |
