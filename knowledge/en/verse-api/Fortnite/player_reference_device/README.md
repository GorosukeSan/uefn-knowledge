# player_reference_device

> Summary: Used to relay `agent` statistics to other devices and `agent`s. Can transmit statistics such as elimination count, eliminated count, or scores when certain conditions are met. Can also project a hologram of the `agent` and display text that can be altered in various positions and curvatures.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to relay `agent` statistics to other devices and `agent`s. Can transmit statistics such as elimination count, eliminated count, or scores when certain conditions are met. Can also project a hologram of the `agent` and display text that can be altered in various positions and curvatures.
player_reference_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device is activated.
    # Sends the `agent` stored in the device.
    ActivatedEvent<public>:listenable(agent) = external {}

    # Signaled when a stat tracked by this device is updated.
    # Sends the `agent` stored in the device.
    TrackedStatChangedEvent<public>:listenable(agent) = external {}

    # Signaled when the `agent` tracked by this device is updated.
    # Sends the new `agent` stored in the device.
    AgentUpdatedEvent<public>:listenable(agent) = external {}

    # Signaled when the `agent` tracked by this fails to be updated.
    # Sends the `agent` that attempted to be stored in this device.
    AgentUpdateFailsEvent<public>:listenable(agent) = external {}

    # Signaled when the `agent` tracked by this device is replaced.
    # Sends the new `agent` stored in the device.
    AgentReplacedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Ends the round/game.
    Activate<public>():void = external {}

    # Registers `Agent` as the `agent` being tracked by this device.
    Register<public>(Agent:agent):void = external {}

    # Clears the state of this device.
    Clear<public>():void = external {}

    # Is true when `Agent` is the player being referenced by the device.
    IsReferenced<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns the `agent` currently referenced by the device.
    GetAgent<public>():?agent = external {}

    # Returns the stat value that this device is currently tracking
    GetStatValue<public>():int = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ActivatedEvent` | `ActivatedEvent<public>:listenable(agent) = external {}` | Signaled when this device is activated. Sends the `agent` stored in the device. |
| `TrackedStatChangedEvent` | `TrackedStatChangedEvent<public>:listenable(agent) = external {}` | Signaled when a stat tracked by this device is updated. Sends the `agent` stored in the device. |
| `AgentUpdatedEvent` | `AgentUpdatedEvent<public>:listenable(agent) = external {}` | Signaled when the `agent` tracked by this device is updated. Sends the new `agent` stored in the device. |
| `AgentUpdateFailsEvent` | `AgentUpdateFailsEvent<public>:listenable(agent) = external {}` | Signaled when the `agent` tracked by this fails to be updated. Sends the `agent` that attempted to be stored in this device. |
| `AgentReplacedEvent` | `AgentReplacedEvent<public>:listenable(agent) = external {}` | Signaled when the `agent` tracked by this device is replaced. Sends the new `agent` stored in the device. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Activate](Activate.md) | Ends the round/game. |
| [Register](Register.md) | Registers `Agent` as the `agent` being tracked by this device. |
| [Clear](Clear.md) | Clears the state of this device. |
| [IsReferenced](IsReferenced.md) | Is true when `Agent` is the player being referenced by the device. |
| [GetAgent](GetAgent.md) | Returns the `agent` currently referenced by the device. |
| [GetStatValue](GetStatValue.md) | Returns the stat value that this device is currently tracking |

## Behavior in the editor
<!-- CHK:BEGIN -->
