# scene_event

> Summary: The type for notifications that travel along the entity hierarchy. Define your own with `class(scene_event)`, send it with `SendDown` or `SendUp`, and receive it in `OnReceive`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
It suits notifications whose sender does not need to know who receives them. A coin only tells its parent "I was collected", and the components placed in the hierarchy decide whether a score, a sound or a display reacts. You can add reactions without touching the coin.

Verse also has `event`, which does a similar job. The difference is what decides who gets it.

| | `scene_event` | [event](../event/README.md) |
| --- | --- | --- |
| Receivers | Every component above or below in the hierarchy | Whoever knows the event and called `Await` or `Subscribe` |
| How to receive | Override `OnReceive` | Wait with `Await()` or register a function with `Subscribe()` |
| Stopping it on the way | Returning `true` keeps it from the next `entity` | Not possible |
| Result for the sender | A `logic` that tells whether anyone took it | None |

If there is exactly one receiver and you know where it is, a public `event` or a direct function call is easier to follow.

## How to use it
In this example coins report upward when they are collected, and the parent tells all coins to come back.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# From a coin to its parent. Not consumed
coin_collected_event<public> := class(scene_event):
    Points<public>:int = 1

# From the parent to every coin. Not consumed
coins_reset_event<public> := class(scene_event){}

coin_component<public> := class<final_super>(component):

    @editable
    Points:int = 1

    var IsCollected<private>:logic = false

    Collect<public>():void =
        if (not IsCollected?):
            set IsCollected = true
            Entity.SendUp(coin_collected_event{Points := Points})

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (coins_reset_event[SceneEvent]):
            set IsCollected = false
        false

coin_box_component<public> := class<final_super>(component):

    @editable
    GoalPoints:int = 10

    var TotalPoints<private>:int = 0

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Collected := coin_collected_event[SceneEvent]):
            AddPoints(Collected.Points)
        false

    AddPoints(Points:int):void =
        set TotalPoints += Points
        if (TotalPoints >= GoalPoints):
            Print("Goal reached")
            set TotalPoints = 0
            Entity.SendDown(coins_reset_event{})
```

Put `coin_box_component` on the parent `entity` and place coins with `coin_component` as its children. Whatever detects the pickup calls `Collect()`.

Give the event class the fields its receivers need. If the fact itself is the whole message, it can be empty, like `coins_reset_event`.

## Choosing how to send
| Function | Reaches | Good for |
| --- | --- | --- |
| [entity.SendUp](../entity/README.md) | Its own `entity`, the parent, the parent's parent and so on | Reports from parts to their manager |
| [entity.SendDown](../entity/SendDown.md) | Its own `entity` and all descendants | Signals from the manager to its parts |
| [component.SendDown](../component/README.md) | That component only | Requests with a known receiver |

The v44.10 digest has no function named `SendDirect`. To hand an event to one receiver, use `component.SendDown`.

**None of these reaches siblings.** Send up to the common parent and let it send down again, or call `SendDown` on the topmost `entity` from `GetSimulationEntity[]`.

## Behavior and notes
- Components on the sender's own `entity` receive it too. In the example, `coin_component` also gets the `coin_collected_event` it sent and ignores it because the type does not match.
- `OnReceive` gets many kinds of events. Cast first, as in `coins_reset_event[SceneEvent]`, and act only on a match.
- Return `false` for notifications meant for everyone. Return `true` only for requests that are done once somebody takes them ([rules for consuming](../../../uefn/02_SceneGraphDesign/SceneEventConsumption.md)).
- There is no error when nobody receives an event. If one does not arrive, check who is above and below in the hierarchy first.
- `SendUp` and `SendDown` cannot be called in a failure context. Call them in the `then` part, not in the condition of an `if`.

## Declaration
```verse
# An event which can be sent through the scene graph.
scene_event<native><public> := interface:
```

## Related
- [component.OnReceive](../component/OnReceive.md)
- [How far a scene_event reaches](../../../uefn/02_SceneGraphDesign/SceneEventRouting.md)
