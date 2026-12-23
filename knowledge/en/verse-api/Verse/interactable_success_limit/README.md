# interactable_success_limit

> Summary: Used to set a limit of times to interact.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Used to set a limit of times to interact.
interactable_success_limit<native><public> := class<concrete>:
    # The number of times the component can be successfully interacted with. A value of false is unlimited.
    # When SuccessfulInteractionCount reaches MaxSuccessfulInteractions all active interactions are canceled, and the component cannot be interacted with.
    var MaxSuccessfulInteractions<public>:?int = external {}

    # The number of times this component has had a successful interaction.
    var SuccessfulInteractionCount<public>:int = external {}

    # Resets the counter for the times this component has had a successful interaction.
    ClearSuccessfulInteractionCount<native><public>()<transacts>:void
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

## Specification
- The declaration is `class<concrete>` (digest). Create it with `interactable_success_limit{}`; `MaxSuccessfulInteractions` is unset (unlimited) and `SuccessfulInteractionCount` is 0 (UEFN editor record). Held in `SuccessLimit` of `basic_interactable_component`.
- In the editor of v44.00, success by `Start[]` from Verse did not increase `SuccessfulInteractionCount`, and `CanInteract[]` stayed successful even with a limit of 1 (UEFN editor record). How it counts when a player actually interacts is not verified.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 3 回まで使える
MakeLimit():interactable_success_limit =
    interactable_success_limit{MaxSuccessfulInteractions := option{3}}

Remaining(S:interactable_success_limit):?int =
    if (M := S.MaxSuccessfulInteractions?) then option{M - S.SuccessfulInteractionCount} else false
```
