# teleporter_device

> Summary: Customizable rift that allows `agent`s and `creative_props` to move instantly between locations. You can use this to move players around your island, or create multi-island experiences with teleporters that take players from one island to another.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Customizable rift that allows `agent`s and `creative_props` to move instantly between locations. You can use this to move players around your island, or create multi-island experiences with teleporters that take players from one island to another.
teleporter_device<public> := class<concrete><final>(creative_device_base, enableable):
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
