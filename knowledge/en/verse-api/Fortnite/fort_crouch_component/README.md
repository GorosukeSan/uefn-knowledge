# fort_crouch_component

> Summary: Component encapsulating crouch settings to drive Fortnite crouched movement
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating crouch settings to drive Fortnite crouched movement
fort_crouch_component<native><public> := class<final_super><epic_internal>(component, enableable, fort_strafeable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Ground speed while walking crouched, in cm/s.
    var<private> CrouchWalkSpeed<native><public>:float = external {}

    SetCrouchWalkSpeed<native><public>(NewCrouchWalkSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Ground speed while jogging crouched, in cm/s. The character is always running when moving forward, so this applies when it isn't, such as backward.
    var<private> CrouchJogSpeed<native><public>:float = external {}

    SetCrouchJogSpeed<native><public>(NewCrouchJogSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Ground speed while running crouched, in cm/s. By default, the character is always considered to be running when moving forward, so this is the forward crouched speed.
    var<private> CrouchRunSpeed<native><public>:float = external {}

    SetCrouchRunSpeed<native><public>(NewCrouchRunSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {1.000000}}
    # Ground speed multiplier, from 0.0 to 1.0, while moving sideways crouched.
    var SidewaysSpeedModifier<override><native>:float = external {}

    SetSidewaysSpeedModifier<native><override>(NewSidewaysSpeedModifier:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {1.000000}}
    # Ground speed multiplier, from 0.0 to 1.0, while moving backwards crouched.
    var BackwardSpeedModifier<override><native>:float = external {}

    SetBackwardSpeedModifier<native><override>(NewBackwardSpeedModifier:float)<transacts>:void

    EnterCrouchEvent<native><public>:listenable(entity) = external {}

    ExitCrouchEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `CrouchWalkSpeed` `@editable` | `var<private> CrouchWalkSpeed<native><public>:float = external {}` | Ground speed while walking crouched, in cm/s. |
| `CrouchJogSpeed` `@editable` | `var<private> CrouchJogSpeed<native><public>:float = external {}` | Ground speed while jogging crouched, in cm/s. The character is always running when moving forward, so this applies when it isn't, such as backward. |
| `CrouchRunSpeed` `@editable` | `var<private> CrouchRunSpeed<native><public>:float = external {}` | Ground speed while running crouched, in cm/s. By default, the character is always considered to be running when moving forward, so this is the forward crouched |
| `SidewaysSpeedModifier` `@editable` | `var SidewaysSpeedModifier<override><native>:float = external {}` | Ground speed multiplier, from 0.0 to 1.0, while moving sideways crouched. |
| `BackwardSpeedModifier` `@editable` | `var BackwardSpeedModifier<override><native>:float = external {}` | Ground speed multiplier, from 0.0 to 1.0, while moving backwards crouched. |
| `EnterCrouchEvent` | `EnterCrouchEvent<native><public>:listenable(entity) = external {}` |  |
| `ExitCrouchEvent` | `ExitCrouchEvent<native><public>:listenable(entity) = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetCrouchWalkSpeed](SetCrouchWalkSpeed.md) |  |
| [SetCrouchJogSpeed](SetCrouchJogSpeed.md) |  |
| [SetCrouchRunSpeed](SetCrouchRunSpeed.md) |  |
| [SetSidewaysSpeedModifier](SetSidewaysSpeedModifier.md) |  |
| [SetBackwardSpeedModifier](SetBackwardSpeedModifier.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## Behavior in the editor
- Partially verified (v43.12, in the editor): `IsEnabled of fort_crouch_component` → `no component`

## Notes
- In the editor (v43.12), this component was not attached anywhere: not to the player's character entity, not to the player entity, and not anywhere in the whole simulation. The default character did not use it in that version. Whether it takes effect if you `AddComponents` it yourself, or is meant only for a specific feature, is unverified.
- In a record from `v44.10`, the default character entity had this component (checked with one player).
