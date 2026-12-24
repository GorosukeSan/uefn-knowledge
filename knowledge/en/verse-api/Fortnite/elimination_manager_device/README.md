# elimination_manager_device

> Summary: Drops items when a player or target is eliminated, and reports the eliminator and the eliminated player in separate events.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for rewards such as "eliminations drop ammo". The items and the eliminations that count are set in the Details panel.

If you do not need items and want to look at eliminations character by character, subscribe to [EliminatedEvent](../fort_character/EliminatedEvent.md).

## How to use it
The two events have similar names. `EliminatedEvent` sends the player who was eliminated, and `EliminationEvent` sends the one who did it.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

elimination_notice_device := class(creative_device):

    @editable
    EliminationManager:elimination_manager_device = elimination_manager_device{}

    @editable
    MessageDevice:hud_message_device = hud_message_device{}

    EliminatorText<localizes>:message = "Elimination!"
    EliminatedText<localizes>:message = "You were eliminated"

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            EliminationManager.EliminationEvent.Subscribe(OnElimination)
            EliminationManager.EliminatedEvent.Subscribe(OnEliminated)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnElimination(MaybeEliminator:?agent):void =
        if (Eliminator := MaybeEliminator?):
            MessageDevice.Show(Eliminator, EliminatorText, ?DisplayTime := 2.0)

    OnEliminated(Eliminated:agent):void =
        MessageDevice.Show(Eliminated, EliminatedText, ?DisplayTime := 2.0)
```

The eliminator is a `?agent`. When something other than an agent caused the elimination, it is empty (`false`), so give points or rewards only when it can be unwrapped with `?`.

To learn whether the dropped item was picked up, use `ItemPickedUpEvent` of the parent, [base_item_spawner_device](../base_item_spawner_device/README.md).

## Declaration
```verse
# Used to spawn items when an `agent` or specified target is eliminated.
elimination_manager_device<public> := class<concrete><final>(base_item_spawner_device):
    # Signaled when a qualifying elimination occurs.
    # Sends the eliminated `agent`.
    EliminatedEvent<public>:listenable(agent) = external {}

    # Signaled when a qualifying elimination occurs.
    # Sends the eliminator `agent`. If the eliminator is a non-agent then `false` is returned.
    EliminationEvent<public>:listenable(?agent) = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `EliminatedEvent` | `listenable(agent)` | Signaled when a qualifying elimination occurs. Sends the eliminated `agent`. |
| `EliminationEvent` | `listenable(?agent)` | Signaled when a qualifying elimination occurs. Sends the eliminator `agent`. If the eliminator is a non-agent then `false` is returned. |

## Related
- [Bonus points for an elimination streak](../../../uefn/06_Samples/EliminationStreak.md)
