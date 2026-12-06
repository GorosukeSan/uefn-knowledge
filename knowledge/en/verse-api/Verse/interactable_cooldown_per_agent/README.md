# interactable_cooldown_per_agent

> Summary: Used to set a cooldown per agent when interacted.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Used to set a cooldown per agent when interacted.
interactable_cooldown_per_agent<native><public> := class<concrete>:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Duration` `@editable` | `var Duration<native><public>:float = external {}` | The duration in seconds after a successful interaction, before the interacting agent can initiate a subsequent interaction. This is only used if the duration is |
| `RemainingDuration` | `var<private> RemainingDuration<native><public>:[agent]float = external {}` | Deprecated. The cooldown remaining, in seconds, before a particular agent is able to initiate an interaction on this component. Use GetRemainingDurationForAgent |
| `ExpiredEvent` | `ExpiredEvent<native><public>:listenable(agent) = external {}` | Event which fires when the per agent cooldown expires. Sends the agent which was previously affected by the cooldown. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetRemainingDurationForAgent](SetRemainingDurationForAgent.md) | Set the remaining per agent cooldown duration in seconds, for the agent supplied.When a cooldown starts on the component |
| [GetRemainingDurationForAgent](GetRemainingDurationForAgent.md) | Get the remaining per agent cooldown duration in seconds, for the agent supplied. Returns zero when that agent has no co |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Defaults of interactable_cooldown_per_agent{}` → `default=(duration=0.000000)`
