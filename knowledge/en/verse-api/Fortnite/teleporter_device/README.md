# teleporter_device

> Summary: Customizable rift that allows `agent`s and `creative_props` to move instantly between locations. You can use this to move players around your island, or create multi-island experiences with teleporters that take players from one island to another.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Customizable rift that allows `agent`s and `creative_props` to move instantly between locations. You can use this to move players around your island, or create multi-island experiences with teleporters that take players from one island to another.
teleporter_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Signaled when an `agent` enters this device.
    # Sends the `agent` that entered this device.
    EnterEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` emerges from this device.
    # Sends the `agent` that emerged from this device.
    TeleportedEvent<public>:listenable(agent) = external {}

    # Teleport `Agent` to the target group using this device.
    Activate<public>(Agent:agent):void = external {}

    # When a link is activated, the current destination teleporter will be able to bring the `agent` back to this origin teleporter. Both origin and destination teleporters need to have this activated to work as expected.
    ActivateLinkToTarget<public>():void = external {}

    # Deactivates any currently active Link. The current destination teleporter will no longer be able to return the agent to this origin teleporter.
    DeactivateLinkToTarget<public>():void = external {}

    # Resets the currently selected destination teleporter, and selects an eligible destination. If the target is a *Teleporter Group*, this may be another randomly chosen `teleporter_device` from that group.
    ResetLinkToTarget<public>():void = external {}

    # Teleport `Agent` to this device.
    Teleport<public>(Agent:agent):void = external {}

    @available {MinUploadedAtFNVersion := 4300}
    # Signaled when a 'creative_prop' enters this device.
    # Sends the 'creative_prop' that entered this device.
    EnterPropEvent<public>:listenable(creative_prop) = external {}

    @available {MinUploadedAtFNVersion := 4300}
    # Signaled when a `creative_prop` emerges from this device.
    # Sends the `creative_prop` that emerged from this device.
    TeleportPropEvent<public>:listenable(creative_prop) = external {}

    Enable<override>():void = external {}

    Disable<override>():void = external {}

    IsEnabled<override>()<transacts><decides>:void = external {}

    @available {MinUploadedAtFNVersion := 4300}
    # Teleport `Prop` to the target group using this device.
    Activate<public>(Prop:creative_prop):void = external {}

    @available {MinUploadedAtFNVersion := 4300}
    # Teleport `Prop` to this device.
    Teleport<public>(Prop:creative_prop):void = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `EnterEvent` | `EnterEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` enters this device. Sends the `agent` that entered this device. |
| `TeleportedEvent` | `TeleportedEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` emerges from this device. Sends the `agent` that emerged from this device. |
| `EnterPropEvent` | `EnterPropEvent<public>:listenable(creative_prop) = external {}` | Signaled when a 'creative_prop' enters this device. Sends the 'creative_prop' that entered this device. |
| `TeleportPropEvent` | `TeleportPropEvent<public>:listenable(creative_prop) = external {}` | Signaled when a `creative_prop` emerges from this device. Sends the `creative_prop` that emerged from this device. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Activate](Activate.md) | Teleport `Agent` to the target group using this device. |
| [ActivateLinkToTarget](ActivateLinkToTarget.md) | When a link is activated, the current destination teleporter will be able to bring the `agent` back to this origin telep |
| [DeactivateLinkToTarget](DeactivateLinkToTarget.md) | Deactivates any currently active Link. The current destination teleporter will no longer be able to return the agent to |
| [ResetLinkToTarget](ResetLinkToTarget.md) | Resets the currently selected destination teleporter, and selects an eligible destination. If the target is a *Teleporte |
| [Teleport](Teleport.md) | Teleport `Agent` to this device. |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## Behavior in the editor
<!-- CHK:BEGIN -->
