# event

> Summary: A signal of your own. `Signal` delivers it to code waiting in `Await` and to functions registered with `Subscribe`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## When to use it
Use it to tell other code that something happened, such as "the door opened" or "the score changed". The sender does not need to know who listens. Write a type, as in `event(int)`, to pass one value; use `event()` when there is nothing to pass.

If the number or location of the listeners is not fixed, sending through the hierarchy with [Entity.SendDown](../entity/SendDown.md) fits better. An `event` connects parties that hold a reference.

## How to use it
Ringing this bell wakes a waiting loop, and a registered function counts the rings.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

bell_component<public> := class<final_super>(component):
    # Only this component can Signal it
    RangSource<private><final>:event(int) = event(int){}
    # Others can only wait or subscribe
    RangEvent<public><final>:listenable(int) = MakeProxyListenable(RangSource)

    # Called by whoever rings it. Volume is how loud
    Ring<public>(Volume:int):void =
        RangSource.Signal(Volume)

# Goes on the same entity as the bell
bell_listener_component<public> := class<final_super>(component):
    var RingCount<private>:int = 0
    var Subscription<private>:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Bell := Entity.GetComponent[bell_component]):
            set Subscription = option{Bell.RangEvent.Subscribe(CountRing)}

    OnSimulate<override>()<suspends>:void =
        if (Bell := Entity.GetComponent[bell_component]):
            loop:
                Volume := Bell.RangEvent.Await()
                Print("someone rang the bell ({Volume})")
                # Rings during this time are not picked up here
                Sleep(5.0)

    OnEndSimulation<override>():void =
        if (Active := Subscription?):
            Active.Cancel()
        set Subscription = false
        (super:)OnEndSimulation()

    CountRing(Volume:int):void =
        set RingCount += 1
```

Choose how to receive by whether you are in a place that can wait. Inside `<suspends>` code such as `OnSimulate`, a loop with [Await](Await.md) is simplest and needs no cleanup. Elsewhere, or when you must not miss a single one, use [Subscribe](Subscribe.md).

The sample keeps the `event` itself `<private>` and publishes it wrapped in `MakeProxyListenable`. Others can then listen, but cannot `Signal` it.

## Behavior and notes
**Signals are not stored.** A `Signal` while no one is waiting is lost, and a later `Await` does not receive it. The `Await` loop in the sample misses rings that happen during its `Sleep`. The registered `CountRing`, on the other hand, is called every time.

If someone needs to know later whether it has already happened, store that in a variable before calling `Signal`. The receiver checks the variable first and waits only if it has not happened yet.

`Subscribe` is available for islands uploaded with v43.00 or later.

## Declaration
```verse
# A *recurring*, successively signaled parametric `event` with a `payload` allowing a simple mechanism to coordinate between concurrent tasks.
event<native><public>(t:type) := class(signalable(t), awaitable(t), @available {MinUploadedAtFNVersion := 4300} listenable(t)):
    @available {MinUploadedAtFNVersion := 4210}
    (/Verse.org/Verse/event:)Verse_event_Variance_Inherited<private>(:t):tuple(t, t, t) = external {}

    (/Verse.org/Verse/event:)Verse_event_Variance<private>(:t):tuple(t, t) = external {}

    # Suspends the current task until another task calls `Signal`.
    # If called during another invocation of `Signal`, the the task will still suspend and resume during the next call to `Signal`.
    Await<native><override>()<suspends>:t

    # Concurrently resumes the tasks that were suspended by `Await` calls before this call to `Signal`.
    #
    # Tasks are resumed in the order they were suspended. Each task will perform as much work as it can until it encounters a blocking call, whereupon it will transfer control to the next suspended task.
    Signal<native><override>(Val:t):void

    @available {MinUploadedAtFNVersion := 4300}
    # Registers `Callback` to be invoked each time `Signal` is called.
    # Call `Cancel` on the returned `cancelable` to unregister `Callback`.
    Subscribe<native><override>(Callback:type {_(:t):void})<transacts>:cancelable
```

## Functions
| Function | Description |
| --- | --- |
| [Signal](Signal.md) | Sends the signal. Everyone receives the value |
| [Await](Await.md) | Waits for the next `Signal` and returns its value |
| [Subscribe](Subscribe.md) | Registers a function called on every `Signal` |

## Related
- [Waiting for your own events](../../../uefn/01_VerseLanguage/CustomEventsAndAwaitLoops.md)
- [Signals are not queued](../../../uefn/01_VerseLanguage/EventAndTaskSemantics.md)
