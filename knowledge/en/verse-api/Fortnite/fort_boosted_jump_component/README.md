# fort_boosted_jump_component

> Summary: Component encapsulating an amplified launch impulse when jumping from a ledge while sprinting
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating an amplified launch impulse when jumping from a ledge while sprinting
fort_boosted_jump_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Vertical jump velocity during a boosted jump, in cm/s.
    var<private> VerticalVelocity<native><public>:float = external {}

    SetVerticalVelocity<native><public>(NewVerticalVelocity:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Horizontal velocity the character is instantly boosted to when performing a boosted jump, in cm/s.
    var<private> HorizontalVelocity<native><public>:float = external {}

    SetHorizontalVelocity<native><public>(NewHorizontalVelocity:float)<transacts>:void

    BoostedJumpEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `VerticalVelocity` `@editable` | `var<private> VerticalVelocity<native><public>:float = external {}` | Vertical jump velocity during a boosted jump, in cm/s. |
| `HorizontalVelocity` `@editable` | `var<private> HorizontalVelocity<native><public>:float = external {}` | Horizontal velocity the character is instantly boosted to when performing a boosted jump, in cm/s. |
| `BoostedJumpEvent` | `BoostedJumpEvent<native><public>:listenable(entity) = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetVerticalVelocity](SetVerticalVelocity.md) |  |
| [SetHorizontalVelocity](SetHorizontalVelocity.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## Behavior in the editor
(Unverified)
