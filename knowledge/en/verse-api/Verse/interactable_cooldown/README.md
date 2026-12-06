# interactable_cooldown

> Summary: Used to set a cooldown when interacted.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Used to set a cooldown when interacted.
interactable_cooldown<native><public> := class<concrete>:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Duration` `@editable` | `var Duration<native><public>:float = external {}` | The number of seconds after a successful interaction, before being able to initiate a subsequent interaction for anyone. This is only used if duration is greate |
| `RemainingDuration` | `var<public> RemainingDuration<public>:float = external {}` | The remaining cooldown, in seconds, before new interactions can be initiated on this component. |
| `ExpiredEvent` | `ExpiredEvent<native><public>:listenable(tuple()) = external {}` | Event which fires when the shared cooldown expires. |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default values of interactable_cooldown{}` → `default=(duration=0.000000,remaining=0.000000)`
