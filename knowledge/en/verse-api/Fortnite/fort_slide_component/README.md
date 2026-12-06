# fort_slide_component

> Summary: Component encapsulating a momentum-preserving slide with optional slide-kick functionality
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating a momentum-preserving slide with optional slide-kick functionality
fort_slide_component<native><public> := class<final_super><epic_internal>(component, enableable):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `MaxSlideSpeed` `@editable` | `var<private> MaxSlideSpeed<native><public>:float = external {}` | Maximum speed the character can reach while sliding, in cm/s. At or below the minimum slide speed (400 by default), the character cannot slide. |
| `SlideKick` `@editable` | `var<private> SlideKick<native><public>:logic = external {}` | If true, the character's slide impacts enemies, performing Slide Kick damage. |
| `EnterSlideEvent` | `EnterSlideEvent<native><public>:listenable(entity) = external {}` |  |
| `ExitSlideEvent` | `ExitSlideEvent<native><public>:listenable(entity) = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetMaxSlideSpeed](SetMaxSlideSpeed.md) |  |
| [SetSlideKick](SetSlideKick.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## Behavior in the editor
(Unverified)
