# trick_tile_device

> Summary: A trap that removes the floor or wall tile it is attached to. `Reset` brings the tile back.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for pitfalls or a bridge that collapses on cue. It attaches to building tiles. To hide or move a placed prop instead, [creative_prop](../creative_prop/README.md) is the better choice.

## How to use it
This floor drops when someone steps on it and comes back 5 seconds later.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

returning_floor_device := class(creative_device):

    @editable
    Tile:trick_tile_device = trick_tile_device{}

    @editable
    ReturnSeconds:float = 5.0

    OnBegin<override>()<suspends>:void =
        loop:
            # Count from the moment the tile is gone
            Tile.ActivatedEvent.Await()
            Sleep(ReturnSeconds)
            Tile.Reset()
```

There are two events to wait for. `TriggeredEvent` is the moment it is triggered, and `ActivatedEvent` is when the tile is actually gone. The *Activation Delay* setting puts time between them. The default is 2 seconds, so choose *None* for a floor that drops at once. Play a cracking sound on the first and count the return time from the second, and both match what players see.

### Collapsing it only from code
After `DisableAgentContactTrigger`, touching the tile does nothing. Then `Trigger()` collapses it whenever you like. This bridge can be crossed as usual until the signal comes, and then falls tile by tile.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

collapsing_bridge_device := class(creative_device):

    @editable
    AlarmTrigger:trigger_device = trigger_device{}

    # In the order they should fall
    @editable
    Tiles:[]trick_tile_device = array{}

    @editable
    StepSeconds:float = 0.3

    OnBegin<override>()<suspends>:void =
        for (Tile : Tiles):
            Tile.DisableAgentContactTrigger()
        AlarmTrigger.TriggeredEvent.Await()
        for (Tile : Tiles):
            Tile.Trigger()
            Sleep(StepSeconds)
```

## Behavior and notes
- While disabled, it reacts neither to contact nor to incoming signals.
- `TeleportTo` and `MoveTo` move only the trigger. The tile it removes stays the same.

## Declaration
```verse
# A trap device that destroys the tile it's placed on when activated.
trick_tile_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the tile this device is attached to is removed. This may occur later than `TriggeredEvent` if *Activation Delay* is set on the device.
    # Sends the `agent` that activated this device.
    ActivatedEvent<public>:listenable(agent) = external {}

    # Signaled when this device is triggered.
    # Sends the `agent` that triggered this device.
    TriggeredEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device. While disabled this device will not react to incoming events.
    Disable<public>():void = external {}

    # Flips the device between `Enabled` and `Disable`.
    ToggleEnabled<public>():void = external {}

    # Restores the tile removed when this device was triggered.
    (/Fortnite.com/Devices/trick_tile_device:)Reset<public>():void = external {}

    # Enables this device to trigger when an `agent` makes contact with the device.
    EnableAgentContactTrigger<public>():void = external {}

    # Disables this device from triggering when an `agent` makes contact with the device.
    DisableAgentContactTrigger<public>():void = external {}

    # Flips the device between `EnableAgentContactTrigger` and `DisableAgentContactTrigger.
    ToggleAgentContactTrigger<public>():void = external {}

    # Triggers the device, removing the associated tile.
    Trigger<public>():void = external {}

    # Teleports the `trick_tile_device` to the specified `Position` and `Rotation`.
    # Only the trigger will teleport, the target buildings will not change.
    TeleportTo<override>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void = external {}

    # Teleports the `trick_tile_device` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
    # Only the trigger will teleport, the target buildings will not change.
    TeleportTo<override>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<transacts><decides>:void = external {}

    # Moves the `trick_tile_device` to the specified `Position` and `Rotation` over the specified time, in seconds.
    # Only the trigger will move, the target buildings will not change.
    MoveTo<override>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, OverTime:float)<suspends>:move_to_result = external {}

    # Moves the `trick_tile_device` to the specified `Transform` over the specified time, in seconds.
    # Only the trigger will move, the target buildings will not change.
    MoveTo<override>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ActivatedEvent` | `listenable(agent)` | Arrives when the tile is removed. Sends the `agent` who activated it. |
| `TriggeredEvent` | `listenable(agent)` | Arrives when the device is triggered. Sends the `agent` who triggered it. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables the device. It ignores contact and incoming events. |
| `ToggleEnabled` | Switches between enabled and disabled. |
| `Reset` | Restores the removed tile. |
| `EnableAgentContactTrigger` | Lets contact trigger the device. |
| `DisableAgentContactTrigger` | Stops contact from triggering the device. |
| `ToggleAgentContactTrigger` | Switches whether contact triggers the device. |
| `Trigger` | Triggers the device and removes the tile. |
| `TeleportTo` | Teleports only the trigger. The target tile does not change. |
| `MoveTo` | Moves only the trigger over time. The target tile does not change. |
