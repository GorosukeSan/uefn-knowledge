# trick_tile_device

> Summary: A trap device that destroys the tile it's placed on when activated.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# A trap device that destroys the tile it's placed on when activated.
trick_tile_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ActivatedEvent` | `ActivatedEvent<public>:listenable(agent) = external {}` | Signaled when the tile this device is attached to is removed. This may occur later than `TriggeredEvent` if *Activation Delay* is set on the device. Sends the ` |
| `TriggeredEvent` | `TriggeredEvent<public>:listenable(agent) = external {}` | Signaled when this device is triggered. Sends the `agent` that triggered this device. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. While disabled this device will not react to incoming events. |
| [ToggleEnabled](ToggleEnabled.md) | Flips the device between `Enabled` and `Disable`. |
| [Reset](Reset.md) | Restores the tile removed when this device was triggered. |
| [EnableAgentContactTrigger](EnableAgentContactTrigger.md) | Enables this device to trigger when an `agent` makes contact with the device. |
| [DisableAgentContactTrigger](DisableAgentContactTrigger.md) | Disables this device from triggering when an `agent` makes contact with the device. |
| [ToggleAgentContactTrigger](ToggleAgentContactTrigger.md) | Flips the device between `EnableAgentContactTrigger` and `DisableAgentContactTrigger. |
| [Trigger](Trigger.md) | Triggers the device, removing the associated tile. |
| [TeleportTo](TeleportTo.md) | Teleports the `trick_tile_device` to the specified `Position` and `Rotation`. Only the trigger will teleport, the target |
| [MoveTo](MoveTo.md) | Moves the `trick_tile_device` to the specified `Position` and `Rotation` over the specified time, in seconds. Only the t |
