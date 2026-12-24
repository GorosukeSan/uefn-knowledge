# cancelable

> Summary: A handle for stopping something you started. You meet it most often as the return value of `Subscribe`: calling `Cancel()` stops the registered function from being called.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## When to use it
Whenever you register a function with an event, keep the returned value in a variable. If you discard it there is no way to unregister, and the old function may remain after the component is removed or the round restarts.

If you use `Await` inside `OnSimulate`, the wait stops together with the component and you need no `cancelable`. When both would work, `Await` leaves no cleanup to forget.

## How to use it
When you register several functions, keep them in an array and cancel them all at the end.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Goes on the same entity as an area mesh
gate_watch_component<public> := class<final_super>(component):
    # Registrations needed for the whole run
    var Subscriptions<private>:[]cancelable = array{}
    # A registration that ends after the first call
    var MaybeFirstTouch<private>:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mesh := Entity.GetComponent[mesh_component]):
            set Subscriptions = array:
                Mesh.EntityEnteredEvent.Subscribe(OnEntered)
                Mesh.EntityExitedEvent.Subscribe(OnExited)
            set MaybeFirstTouch = option{Mesh.EntityEnteredEvent.Subscribe(OnFirstTouch)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        CancelFirstTouch()
        (super:)OnEndSimulation()

    CancelFirstTouch():void =
        if (FirstTouch := MaybeFirstTouch?):
            FirstTouch.Cancel()
        set MaybeFirstTouch = false

    OnFirstTouch(Other:entity):void =
        Print("gate: first visitor")
        CancelFirstTouch()

    OnEntered(Other:entity):void =
        Print("gate: entered")

    OnExited(Other:entity):void =
        Print("gate: exited")
```

Group them by lifetime. The sample keeps registrations needed for the whole run in an array and the one that ends early in `MaybeFirstTouch`. If they shared an array, you could not cancel just that one.

For registrations per player, use a `[player]cancelable` map and cancel only the entry of the player who left.

## Behavior and notes
Cancelling an event registration twice is harmless; the second call does nothing.

You can implement `cancelable` in your own class. Its body then runs as many times as it is called, so whether to ignore a second call is up to you.

If you call `Cancel()` inside a condition that fails, the cancellation itself is undone and the registration remains. Call it in the body, not in an `if` condition.

## Declaration
```verse
# Implemented by classes that allow users to cancel an operation. For example, calling `subscribable.Subscribe` with a callback returns a `cancelable` object. Calling `Cancel` on the return object unsubscribes the callback.
cancelable<native><public> := interface:
    # Prevents any current or future work from completing.
    Cancel<native_callable><public>()<transacts>:void
```

## Functions
| Function | Description |
| --- | --- |
| `Cancel` | Cancels the registration or operation |

## Related
- [Managing subscriptions](../../../uefn/02_SceneGraphDesign/SubscriptionAndCancelables.md)
- [event.Subscribe](../event/Subscribe.md)
