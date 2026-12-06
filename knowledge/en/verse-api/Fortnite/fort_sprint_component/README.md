# fort_sprint_component

> Summary: Component encapsulating sprint settings to drive Fortnite sprinting movement
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating sprint settings to drive Fortnite sprinting movement
fort_sprint_component<native><public> := class<final_super><epic_internal>(component, enableable):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `SprintSpeed` `@editable` | `var<private> SprintSpeed<native><public>:float = external {}` | Ground speed while sprinting, in cm/s. |
| `SprintAcceleration` `@editable` | `var<private> SprintAcceleration<native><public>:float = external {}` | Sets the maximum acceleration, which is the rate of change of velocity. |
| `SprintEnergyCost` `@editable` | `var<private> SprintEnergyCost<native><public>:float = external {}` | Energy consumption per second, when actively Sprinting. |
| `SprintJumpEnergyCost` `@editable` | `var<private> SprintJumpEnergyCost<native><public>:float = external {}` | Energy consumed each time the character jumps while sprinting. |
| `ShoulderBash` `@editable` | `var<private> ShoulderBash<native><public>:logic = external {}` | Determines if a character can shoulder bash through closed doors while sprinting. |
| `EnterSprintEvent` | `EnterSprintEvent<native><public>:listenable(entity) = external {}` |  |
| `ExitSprintEvent` | `ExitSprintEvent<native><public>:listenable(entity) = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetSprintSpeed](SetSprintSpeed.md) |  |
| [SetSprintAcceleration](SetSprintAcceleration.md) |  |
| [SetSprintEnergyCost](SetSprintEnergyCost.md) |  |
| [SetSprintJumpEnergyCost](SetSprintJumpEnergyCost.md) |  |
| [SetShoulderBash](SetShoulderBash.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## Behavior in the editor
(Unverified)
