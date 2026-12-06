# mutator_zone_device

> Summary: Used to specify a zone where custom gameplay effects can be applied (e.g. gravity, no build, no weapons).
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to specify a zone where custom gameplay effects can be applied (e.g. gravity, no build, no weapons).
mutator_zone_device<public> := class<concrete><final>(effect_volume_device):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `AgentBeginsEmotingEvent` | `AgentBeginsEmotingEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` in this zone begins emoting. This will not signal if the `agent` is on the *Safe Team* or if *Affects Players* is disabled. Sends the ` |
| `AgentEndsEmotingEvent` | `AgentEndsEmotingEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` in this zone ends emoting. This will not signal if the `agent` is on the *Safe Team* or if *Affects Players* is disabled. Sends the `ag |
| `AgentEntersEvent` | `AgentEntersEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` enters this zone. Sends the `agent` entering this zone. |
| `AgentExitsEvent` | `AgentExitsEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` exits this zone. Sends the `agent` exiting this zone. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [UpdateSelectedClass](UpdateSelectedClass.md) | Updates *Selected Class* to `Agent`'s class. |
| [UpdateSelectedTeam](UpdateSelectedTeam.md) | Updates *Selected Team* to `Agent`'s team. |
| [IsInVolume](IsInVolume.md) | Is true when `Agent` is in the zone. |
| [GetAgentsInVolume](GetAgentsInVolume.md) | Returns an array of agents that are currently occupying the volume. |
