# damage_volume_device

> Summary: Used to specify an area volume which can damage `agent`s, vehicles, and creatures.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to specify an area volume which can damage `agent`s, vehicles, and creatures.
damage_volume_device<public> := class<concrete><final>(effect_volume_device):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `AgentEntersEvent` | `AgentEntersEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` enters the volume. Sends the `agent` entering the volume. |
| `AgentExitsEvent` | `AgentExitsEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` exits the volume. Sends the `agent` exiting the volume. |
| `PropEnterEvent` | `PropEnterEvent<public>:listenable(creative_prop) = external {}` | Signaled when a `creative_prop` enters the device volume. |
| `PropExitEvent` | `PropExitEvent<public>:listenable(creative_prop) = external {}` | Signaled when a `creative_prop` exits the device volume. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [UpdateSelectedClass](UpdateSelectedClass.md) | Updates *Selected Class* to `Agent`'s class. |
| [UpdateSelectedTeam](UpdateSelectedTeam.md) | Updates *Selected Team* to `Agent`'s team. |
| [SetDamage](SetDamage.md) | Sets the damage to be applied each tick within the volume. `Damage` is clamped between `1` and `500`. |
| [GetDamage](GetDamage.md) | Returns the damage to be applied each tick within the volume. |
| [IsInVolume](IsInVolume.md) | Is true when `Agent` is in the zone. |
| [GetAgentsInVolume](GetAgentsInVolume.md) | Returns an array of agents that are currently occupying the volume. |
