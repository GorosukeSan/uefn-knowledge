# fort_skydive_component

> Summary: Component encapsulating free-fall descent with lateral steering and a capped fall speed
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating free-fall descent with lateral steering and a capped fall speed
fort_skydive_component<native><public> := class<final_super><epic_internal>(component, enableable):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `MaxAcceleration` `@editable` | `var<private> MaxAcceleration<native><public>:float = external {}` | Maximum acceleration achievable while skydiving, in cm/s^2. |
| `DivingLateralFriction` `@editable` | `var<private> DivingLateralFriction<native><public>:float = external {}` | Horizontal friction applied while diving, damping lateral drift. |
| `DivingMaxLateralSpeed` `@editable` | `var<private> DivingMaxLateralSpeed<native><public>:float = external {}` | Maximum horizontal speed while diving, in cm/s. |
| `DivingTerminalVelocity` `@editable` | `var<private> DivingTerminalVelocity<native><public>:float = external {}` | Maximum downward speed while diving straight down, in cm/s. Blended with FreeFallTerminalVelocity by dive angle. |
| `FreeFallLateralFriction` `@editable` | `var<private> FreeFallLateralFriction<native><public>:float = external {}` | Horizontal friction applied while free falling without diving, damping lateral drift. |
| `FreeFallMaxLateralSpeed` `@editable` | `var<private> FreeFallMaxLateralSpeed<native><public>:float = external {}` | Maximum horizontal speed while free falling without diving, in cm/s. |
| `FreeFallTerminalVelocity` `@editable` | `var<private> FreeFallTerminalVelocity<native><public>:float = external {}` | Maximum downward speed while free falling without diving, in cm/s. |
| `EnterSkydiveEvent` | `EnterSkydiveEvent<native><public>:listenable(entity) = external {}` |  |
| `ExitSkydiveEvent` | `ExitSkydiveEvent<native><public>:listenable(entity) = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetMaxAcceleration](SetMaxAcceleration.md) |  |
| [SetDivingLateralFriction](SetDivingLateralFriction.md) |  |
| [SetDivingMaxLateralSpeed](SetDivingMaxLateralSpeed.md) |  |
| [SetDivingTerminalVelocity](SetDivingTerminalVelocity.md) |  |
| [SetFreeFallLateralFriction](SetFreeFallLateralFriction.md) |  |
| [SetFreeFallMaxLateralSpeed](SetFreeFallMaxLateralSpeed.md) |  |
| [SetFreeFallTerminalVelocity](SetFreeFallTerminalVelocity.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## Behavior in the editor
- Partially verified (v43.12, in the editor): `IsEnabled of fort_skydive_component` → `no component`

## Notes
- In the editor (v43.12), this component was not attached anywhere: not to the player's character entity, not to the player entity, and not anywhere in the whole simulation. It is not used by the default character. Whether it takes effect if you `AddComponents` it yourself, or is meant only for a specific feature, is unverified.
