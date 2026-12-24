# listenable

> Summary: The common type of everything you can wait for and subscribe to. Events of devices and components and your own `event` all look like the same `listenable` to the receiver.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## When to use it
Write it as the type when you pass an event as an argument or a field. A parameter of type `listenable(agent)` accepts a button, an interaction or any other event that sends an `agent`.

It is also the type for publishing your own `event`. If you expose the `event` itself, receivers can `Signal` it too. As a `listenable`, all they can do is wait and subscribe.

## How to use it
This door takes the signal that opens it as an argument. It does not know where the signal comes from.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# The side that sends the signal
lever_component<public> := class<final_super>(component):
    PulledSource<private><final>:event() = event(){}
    PulledEvent<public><final>:listenable() = MakeProxyListenable(PulledSource)

    Pull<public>():void =
        PulledSource.Signal()

# The side that reacts. Goes on a parent or ancestor of the lever
lever_door_component<public> := class<final_super>(component):
    @editable
    OpenSeconds:float = 3.0

    OnSimulate<override>()<suspends>:void =
        Sleep(0.0)
        Levers := for (Lever : Entity.FindDescendantComponents(lever_component)):
            Lever
        if (Lever := Levers[0]):
            OpenOnSignal(Lever.PulledEvent)

    # With listenable() as the type, any source will do
    OpenOnSignal(OpenSignal:listenable())<suspends>:void =
        loop:
            OpenSignal.Await()
            Print("door: open")
            Sleep(OpenSeconds)
            Print("door: closed")
```

The publishing side wraps the event in `MakeProxyListenable`. Changing only the type to `listenable` is not enough, because the receiver could cast it back to the original `event` and call `Signal`.

## Behavior and notes
The two ways of receiving differ as they do for [event](../event/README.md). `Await()` receives only signals sent after the wait began, while a function passed to `Subscribe()` is called every time until you cancel it with the returned [cancelable](../cancelable/README.md).

If a function only needs to wait, make its parameter `awaitable`, and it will accept a [task](../task/README.md) as well.

## Declaration
```verse
# A parametric interface combining `awaitable` and `subscribable`.
listenable<native><public>(payload:type) := interface(awaitable(payload), subscribable(payload)):
    @available {MinUploadedAtFNVersion := 4210}
    (/Verse.org/Verse/listenable:)Verse_listenable_Variance_Inherited<private>():tuple(payload, payload, payload) = external {}
```

## Related
- [Publishing your own events](../../../uefn/01_VerseLanguage/CustomEventsAndAwaitLoops.md)
