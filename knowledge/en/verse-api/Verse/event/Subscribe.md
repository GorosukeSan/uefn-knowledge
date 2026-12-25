# event.Subscribe

> Summary: Registers a function that is called on every `Signal`. The returned `cancelable` is what you use to unregister it.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Keeps lap records and remembers the fastest lap
lap_counter_component<public> := class<final_super>(component):
    # Signaled each time a lap is completed
    LapCompleted<public>:event(float) = event(float){}

    var BestSeconds<private>:?float = false
    var Subscription<private>:?cancelable = false

    # Starts recording. Does not register twice
    StartRecording<public>():void =
        StopRecording()
        set Subscription = option{LapCompleted.Subscribe(OnLapCompleted)}

    StopRecording<public>():void =
        if (Active := Subscription?):
            Active.Cancel()
        set Subscription = false

    OnEndSimulation<override>():void =
        StopRecording()
        (super:)OnEndSimulation()

    OnLapCompleted(LapSeconds:float):void =
        # Update only if there is no record yet or this lap was faster
        if (LapSeconds < (BestSeconds? or Inf)):
            set BestSeconds = option{LapSeconds}
            Print("best lap: {LapSeconds}")
```

The function takes one `int` for `event(int)` and nothing for `event()`. To pass something extra such as an index, make a small class that holds the value and register its method ([Managing the cancelable from Subscribe](../../../uefn/01_VerseLanguage/SubscriptionLifecycle.md)).

## Behavior and notes
Do not discard the return value; keep it in a variable. Without it there is no way to unregister, and if you subscribe again every round, the function runs two, three times and more.

Registering the same function twice makes it run twice per `Signal`. You also get two `cancelable`s, so cancelling one brings it back to once.

A registered function cannot wait. For work that waits, `spawn` from it or receive the event in an [Await](Await.md) loop.

Do not subscribe inside a condition that may fail. `Subscribe` can be rolled back, so when the condition fails the registration is undone as well.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Registers `Callback` to be invoked each time `Signal` is called.
# Call `Cancel` on the returned `cancelable` to unregister `Callback`.
Subscribe<native><override>(Callback:type {_(:t):void})<transacts>:cancelable
```
