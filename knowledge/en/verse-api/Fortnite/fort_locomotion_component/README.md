# fort_locomotion_component

> Summary: Component encapsulating base movement capability: ground speeds and airborne directional control
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating base movement capability: ground speeds and airborne directional control
fort_locomotion_component<native><public> := class<final_super><epic_internal>(component, fort_strafeable, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Minimum movement speed (cm/s) the character can move. Clamps at 0.0.
    var<private> WalkSpeed<native><public>:float = external {}

    SetWalkSpeed<native><public>(NewWalkSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Ground speed while jogging, in cm/s. The character is always running when moving forward, so this applies when it isn't, such as backward.
    var<private> JogSpeed<native><public>:float = external {}

    SetJogSpeed<native><public>(NewJogSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Ground speed while running, in cm/s. By default, the character is always considered to be running when moving forward, so this is the forward speed.
    var<private> RunSpeed<native><public>:float = external {}

    SetRunSpeed<native><public>(NewRunSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100000.000000}}
    # Sets the maximum acceleration, which is the rate of change of velocity.
    var<private> Acceleration<native><public>:float = external {}

    SetAcceleration<native><public>(NewAcceleration:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {1.000000}}
    # Degree of horizontal control, from 0.0 to 1.0, the character has while airborne.
    var<private> AirControl<native><public>:float = external {}

    SetAirControl<native><public>(NewAirControl:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {1.000000}}
    # Ground speed multiplier, from 0.0 to 1.0, while moving sideways.
    var SidewaysSpeedModifier<override><native>:float = external {}

    SetSidewaysSpeedModifier<native><override>(NewSidewaysSpeedModifier:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {1.000000}}
    # Ground speed multiplier, from 0.0 to 1.0, while moving backwards.
    var BackwardSpeedModifier<override><native>:float = external {}

    SetBackwardSpeedModifier<native><override>(NewBackwardSpeedModifier:float)<transacts>:void

    EnterInAirEvent<native><public>:listenable(entity) = external {}

    ExitInAirEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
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
- In the editor (v43.12), this component was not attached anywhere: not to the player's character entity, not to the player entity, and not anywhere in the whole simulation. The default character did not use it in that version. Whether it takes effect if you `AddComponents` it yourself, or is meant only for a specific feature, is unverified.
- In a record from `v44.10`, the default character entity had this component (checked with one player).
