# Verse.event

> Summary: The type of an event that carries no value. Create it with `event(){}` and fire it with `Signal()`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## How to use it
Use it to announce only that something happened, such as "ready" or "finished". To send a value along, such as who or how many points, use [event(t)](../event/README.md).

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

round_gate := class:
    OpenedSignal<private>:event() = event(){}

    # Others can only wait or subscribe
    GetOpenedEvent<public>():listenable() =
        OpenedSignal

    Open<public>():void =
        OpenedSignal.Signal()

WaitForGate(Gate:round_gate)<suspends>:void =
    Gate.GetOpenedEvent().Await()
    Print("opened")
```

The event itself is `<private>`, and others see it as a `listenable()`. That way only this class calls `Signal`.

## Behavior and notes
- It only reaches those waiting at the moment of `Signal()`. A later `Await()` does not receive an earlier signal. If you need to know whether it already happened, remember it in a variable such as a `logic`.
- Code waiting with `Await()` resumes first, then the functions passed to `Subscribe` run. The order among those functions changes each time (v44.00), so put steps whose order matters in one function.

## Declaration
```verse
# A *recurring*, successively signaled event allowing a simple mechanism to coordinate between concurrent tasks.
event<public>() := event(tuple())
```

## Related
- [event](../event/README.md)
- [listenable](../listenable/README.md)
- [Semantics of event and task](../../../uefn/01_VerseLanguage/EventAndTaskSemantics.md)
