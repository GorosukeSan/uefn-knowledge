# fort_locomotion_component

> Summary: Component encapsulating base movement capability: ground speeds and airborne directional control
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating base movement capability: ground speeds and airborne directional control
fort_locomotion_component<native><public> := class<final_super><epic_internal>(component, fort_strafeable, enableable):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `WalkSpeed` `@editable` | `var<private> WalkSpeed<native><public>:float = external {}` | Minimum movement speed (cm/s) the character can move. Clamps at 0.0. |
| `JogSpeed` `@editable` | `var<private> JogSpeed<native><public>:float = external {}` | Ground speed while jogging, in cm/s. The character is always running when moving forward, so this applies when it isn't, such as backward. |
| `RunSpeed` `@editable` | `var<private> RunSpeed<native><public>:float = external {}` | Ground speed while running, in cm/s. By default, the character is always considered to be running when moving forward, so this is the forward speed. |
| `Acceleration` `@editable` | `var<private> Acceleration<native><public>:float = external {}` | Sets the maximum acceleration, which is the rate of change of velocity. |
| `AirControl` `@editable` | `var<private> AirControl<native><public>:float = external {}` | Degree of horizontal control, from 0.0 to 1.0, the character has while airborne. |
| `SidewaysSpeedModifier` `@editable` | `var SidewaysSpeedModifier<override><native>:float = external {}` | Ground speed multiplier, from 0.0 to 1.0, while moving sideways. |
| `BackwardSpeedModifier` `@editable` | `var BackwardSpeedModifier<override><native>:float = external {}` | Ground speed multiplier, from 0.0 to 1.0, while moving backwards. |
| `EnterInAirEvent` | `EnterInAirEvent<native><public>:listenable(entity) = external {}` |  |
| `ExitInAirEvent` | `ExitInAirEvent<native><public>:listenable(entity) = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetWalkSpeed](SetWalkSpeed.md) |  |
| [SetJogSpeed](SetJogSpeed.md) |  |
| [SetRunSpeed](SetRunSpeed.md) |  |
| [SetAcceleration](SetAcceleration.md) |  |
| [SetAirControl](SetAirControl.md) |  |
| [SetSidewaysSpeedModifier](SetSidewaysSpeedModifier.md) |  |
| [SetBackwardSpeedModifier](SetBackwardSpeedModifier.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## Behavior in the editor
- Partially verified (v43.12, in the editor): `SetSprintSpeed / SetWalkSpeed on the character's fort_locomotion_component` → `no component`
- Partially verified (v43.12, in the editor): `Number of fort_locomotion_component among the player's descendants / in the whole simulation` → `underPlayer=0 underSim=0`

## Notes
- In the editor (v43.12), this component was not attached anywhere: not to the player's character entity, not to the player entity, and not anywhere in the whole simulation. It is not used by the default character. Whether it takes effect if you `AddComponents` it yourself, or is meant only for a specific feature, is unverified.
