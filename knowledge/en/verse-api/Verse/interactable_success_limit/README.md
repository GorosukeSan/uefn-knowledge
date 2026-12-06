# interactable_success_limit

> Summary: Used to set a limit of times to interact.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Used to set a limit of times to interact.
interactable_success_limit<native><public> := class<concrete>:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `MaxSuccessfulInteractions` | `var MaxSuccessfulInteractions<public>:?int = external {}` | The number of times the component can be successfully interacted with. A value of false is unlimited. When SuccessfulInteractionCount reaches MaxSuccessfulInter |
| `SuccessfulInteractionCount` | `var SuccessfulInteractionCount<public>:int = external {}` | The number of times this component has had a successful interaction. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [ClearSuccessfulInteractionCount](ClearSuccessfulInteractionCount.md) | Resets the counter for the times this component has had a successful interaction. |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Defaults of interactable_success_limit{}, and ClearSuccessfulInteractionCount after setting the success count to 1` → `defaultMax=none count set1=0 afterClear=0`
