# subscribable

> Summary: The interface for things you can register a function on with `Subscribe`. It cannot be awaited or signaled.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## When to use it
Use it when a parameter only needs to be something you can subscribe to. For exposing an event to others, [listenable](../listenable/README.md) is friendlier because callers can also await it.

| Type | Subscribe | Await | Signal |
| --- | --- | --- | --- |
| `subscribable(t)` | yes | no | no |
| [awaitable](../awaitable/README.md)`(t)` | no | yes | no |
| [listenable](../listenable/README.md)`(t)` | yes | yes | no |
| [event](../event/README.md)`(t)` | yes | yes | yes |

## How to use it
This counter does not care who sends the event. Any event that carries an `agent` will do, such as `InteractedWithEvent` on a `button_device` or `AgentEntersEvent` on a `volume_device`. `TriggeredEvent` on a `trigger_device` sends a `?agent`, so its type does not fit.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

agent_counter := class:
    var Count:int = 0
    var Subscription:?cancelable = false

    Start(Source:subscribable(agent)):void =
        Stop()
        set Subscription = option{Source.Subscribe(OnAgent)}

    Stop():void =
        if (Active := Subscription?):
            Active.Cancel()
        set Subscription = false

    OnAgent(Agent:agent):void =
        set Count += 1
```

Keep the `cancelable` that `Subscribe` returns and call `Cancel()` when you are done. If you drop it, there is no other way to unregister.

## Behavior and notes
After `Cancel()`, a `Signal` no longer calls the function (v44.00). For events without a value, write `subscribable()`, an alias of `subscribable(tuple())`.

## Declaration
```verse
# A parametric interface implemented by events with a `payload` that can be subscribed to.
# Matched with `signalable.`
subscribable<native><public>(t:type) := interface:
    (/Verse.org/Verse/subscribable:)Verse_subscribable_Variance<private>():tuple(t) = external {}

    # Registers `Callback` to be invoked on matching calls to `signable.Signal`.
    # Returns an unsubscriber object. Call `cancelable.Cancel` on the unsubscriber to unregister `Callback`.
    Subscribe<public>(Callback:type {_(:t):void})<transacts>:cancelable
```

## Functions
| Function | Description |
| --- | --- |
| `Subscribe` | Registers a function to call on each event and returns a `cancelable` to unregister it |

## Related
- [event](../event/README.md)
- [Managing subscriptions and cancelables](../../../uefn/02_SceneGraphDesign/SubscriptionAndCancelables.md)
