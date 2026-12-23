# fort_skydive_component

> Summary: Component encapsulating free-fall descent with lateral steering and a capped fall speed
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating free-fall descent with lateral steering and a capped fall speed
fort_skydive_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100000.000000}}
    # Maximum acceleration achievable while skydiving, in cm/s^2.
    var<private> MaxAcceleration<native><public>:float = external {}

    SetMaxAcceleration<native><public>(NewMaxAcceleration:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100.000000}}
    # Horizontal friction applied while diving, damping lateral drift.
    var<private> DivingLateralFriction<native><public>:float = external {}

    SetDivingLateralFriction<native><public>(NewDivingLateralFriction:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Maximum horizontal speed while diving, in cm/s.
    var<private> DivingMaxLateralSpeed<native><public>:float = external {}

    SetDivingMaxLateralSpeed<native><public>(NewDivingMaxLateralSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Maximum downward speed while diving straight down, in cm/s. Blended with FreeFallTerminalVelocity by dive angle.
    var<private> DivingTerminalVelocity<native><public>:float = external {}

    SetDivingTerminalVelocity<native><public>(NewDivingTerminalVelocity:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100.000000}}
    # Horizontal friction applied while free falling without diving, damping lateral drift.
    var<private> FreeFallLateralFriction<native><public>:float = external {}

    SetFreeFallLateralFriction<native><public>(NewFreeFallLateralFriction:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Maximum horizontal speed while free falling without diving, in cm/s.
    var<private> FreeFallMaxLateralSpeed<native><public>:float = external {}

    SetFreeFallMaxLateralSpeed<native><public>(NewFreeFallMaxLateralSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Maximum downward speed while free falling without diving, in cm/s.
    var<private> FreeFallTerminalVelocity<native><public>:float = external {}

    SetFreeFallTerminalVelocity<native><public>(NewFreeFallTerminalVelocity:float)<transacts>:void

    EnterSkydiveEvent<native><public>:listenable(entity) = external {}

    ExitSkydiveEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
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
- In the editor (v43.12), this component was not attached anywhere: not to the player's character entity, not to the player entity, and not anywhere in the whole simulation. The default character did not use it in that version. Whether it takes effect if you `AddComponents` it yourself, or is meant only for a specific feature, is unverified.
- In a record from `v44.10`, the default character entity had this component (checked with one player).
