# fort_leashable

> Summary: fort_leashable
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
@deprecated {Message := "Use `guard_actions_component` instead."}
fort_leashable<public> := interface<epic_internal>:
```

- `@deprecated {Message := "Use `guard_actions_component` instead."}`: deprecated

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetLeashPosition](SetLeashPosition.md) | Set custom leash position. 'InnerRadius' ranges from 0.0 to 20000.0 (in centimeters). 'OuterRadius' ranges from 0.0 to 2 |
| [SetLeashAgent](SetLeashAgent.md) | Set the agent to be the new center of the leash. 'InnerRadius' ranges from 0.0 to 20000.0 (in centimeters). 'OuterRadius |
| [ClearLeash](ClearLeash.md) | Removes the current leash. |

## Notes
- Deprecated: use `guard_actions_component`.
