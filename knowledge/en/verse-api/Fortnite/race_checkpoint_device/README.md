# race_checkpoint_device

> Summary: A checkpoint that forms the route of a race. Use it together with [race_manager_device](../race_manager_device/README.md).
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
`race_manager_device` handles the start and the finish. This device handles whether someone passed this point and whether it is their next target. Connect it to Verse to play effects at a checkpoint or to add a shortcut.

For respawn points, the [checkpoint respawn sample](../../../uefn/06_Samples/CheckpointRespawn.md) fits better, because it has no race order.

## How to use it
*Checkpoint Number* decides the order, not the order in which you placed the devices, so number them along the course.

When someone takes a shortcut, this example moves their next target to the checkpoint beyond its exit. Otherwise they would have to go back to the checkpoint they skipped.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

race_shortcut_device := class(creative_device):

    # The entrance of the shortcut
    @editable
    ShortcutTrigger:trigger_device = trigger_device{}

    # The first checkpoint beyond the exit
    @editable
    NextCheckpoint:race_checkpoint_device = race_checkpoint_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{ShortcutTrigger.TriggeredEvent.Subscribe(OnShortcut)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnShortcut(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            NextCheckpoint.SetAsCurrentCheckpoint(Agent)
```

`SetAsCurrentCheckpoint` only works for a checkpoint the person has not passed yet. You can move someone ahead, but not back to a checkpoint they have already passed. Calling it before the race has begun starts the race.

### The three events
| Event | When it arrives |
| --- | --- |
| `CheckpointBecomesCurrentForTheFirstTimeEvent` | When the first person targets this checkpoint |
| `CheckpointBecomesCurrentEvent` | When each person targets this checkpoint |
| `CheckpointCompletedEvent` | When each person passes this checkpoint |

Use the first to lower a bridge once for the leader, the second to show an arrow to that person only, and the third to play a passing sound.

## Declaration
```verse
# Used in tandem with `race_manager_device` to define the route players must traverse.
race_checkpoint_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this checkpoint becomes the next checkpoint that `agent`s need to pass for the first time.
    # Sends the first `agent` who is now targeting this checkpoint.
    CheckpointBecomesCurrentForTheFirstTimeEvent<public>:listenable(agent) = external {}

    # Signaled when this checkpoint becomes the current checkpoint for `agent`.
    # Sends the `agent` who is now targeting this checkpoint.
    CheckpointBecomesCurrentEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` passes this checkpoint.
    # Sends the `agent` that passed this checkpoint.
    CheckpointCompletedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Sets this checkpoint as the current checkpoint for `Agent`. This only functions if `Agent` has not already passed this checkpoint.
    SetAsCurrentCheckpoint<public>(Agent:agent):void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `CheckpointBecomesCurrentForTheFirstTimeEvent` | `listenable(agent)` | Arrives when this first becomes anyone's next checkpoint. Sends that `agent`. |
| `CheckpointBecomesCurrentEvent` | `listenable(agent)` | Sends the `agent` who is now targeting this checkpoint. |
| `CheckpointCompletedEvent` | `listenable(agent)` | Sends the `agent` who passed this checkpoint. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `SetAsCurrentCheckpoint` | Makes this the person's next checkpoint. Only works if they have not passed it yet. |
