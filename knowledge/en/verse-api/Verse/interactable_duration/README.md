# interactable_duration

> Summary: Used to set an interaction duration.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Used to set an interaction duration.
interactable_duration<native><public> := class<concrete>:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `InteractDuration` | `var InteractDuration<public>:float = external {}` | The number of seconds an agent must spend interacting with the object to successfully complete an interaction. 0.0 or less results in an immediate successful in |
| `MaxSimultaneousInteractors` | `var MaxSimultaneousInteractors<public>:?int = external {}` | The max number of simultaneous interactors. A value of false is unlimited.  This value represents how many agents may have active interactions. If this changes |

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetRemainingInteractDurationForAgent](GetRemainingInteractDurationForAgent.md) | Returns an agent’s remaining duration, in seconds, for interaction. Fails if the agent is not interacting with this comp |
| [SetRemainingInteractDurationForAgent](SetRemainingInteractDurationForAgent.md) | Sets an agent’s remaining duration, in seconds, for interaction. Fails if the agent is not interacting with this compone |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Defaults of interactable_duration{}` → `default=(duration=0.000000,maxSimul=none)`
