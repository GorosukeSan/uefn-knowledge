# fort_glide_component

> Summary: Component encapsulating a deployable glider providing steerable, speed-limited descent
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating a deployable glider providing steerable, speed-limited descent
fort_glide_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100.000000}}
    # Horizontal friction applied while gliding, damping lateral drift.
    var<private> LateralFriction<native><public>:float = external {}

    SetLateralFriction<native><public>(NewLateralFriction:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Maximum horizontal speed while gliding, in cm/s.
    var<private> MaxLateralSpeed<native><public>:float = external {}

    SetMaxLateralSpeed<native><public>(NewMaxLateralSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Maximum downward speed while gliding, in cm/s.
    var<private> TerminalVelocity<native><public>:float = external {}

    SetTerminalVelocity<native><public>(NewTerminalVelocity:float)<transacts>:void

    @editable {}
    # If true, the glider can be redeployed mid-air when the character is at a sufficient height.
    var<private> GliderRedeploy<native><public>:logic = external {}

    SetGliderRedeploy<native><public>(NewGliderRedeploy:logic)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100000.000000}}
    # Minimum height above the ground at which the glider can be deployed, in cm.
    var<private> MinimumDeployHeight<native><public>:float = external {}

    SetMinimumDeployHeight<native><public>(NewMinimumDeployHeight:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100000.000000}}
    # Height above the ground at which the glider deploys automatically, in cm.
    var<private> AutoDeployHeight<native><public>:float = external {}

    SetAutoDeployHeight<native><public>(NewAutoDeployHeight:float)<transacts>:void

    EnterGlideEvent<native><public>:listenable(entity) = external {}

    ExitGlideEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `LateralFriction` `@editable` | `var<private> LateralFriction<native><public>:float = external {}` | Horizontal friction applied while gliding, damping lateral drift. |
| `MaxLateralSpeed` `@editable` | `var<private> MaxLateralSpeed<native><public>:float = external {}` | Maximum horizontal speed while gliding, in cm/s. |
| `TerminalVelocity` `@editable` | `var<private> TerminalVelocity<native><public>:float = external {}` | Maximum downward speed while gliding, in cm/s. |
| `GliderRedeploy` `@editable` | `var<private> GliderRedeploy<native><public>:logic = external {}` | If true, the glider can be redeployed mid-air when the character is at a sufficient height. |
| `MinimumDeployHeight` `@editable` | `var<private> MinimumDeployHeight<native><public>:float = external {}` | Minimum height above the ground at which the glider can be deployed, in cm. |
| `AutoDeployHeight` `@editable` | `var<private> AutoDeployHeight<native><public>:float = external {}` | Height above the ground at which the glider deploys automatically, in cm. |
| `EnterGlideEvent` | `EnterGlideEvent<native><public>:listenable(entity) = external {}` |  |
| `ExitGlideEvent` | `ExitGlideEvent<native><public>:listenable(entity) = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetLateralFriction](SetLateralFriction.md) |  |
| [SetMaxLateralSpeed](SetMaxLateralSpeed.md) |  |
| [SetTerminalVelocity](SetTerminalVelocity.md) |  |
| [SetGliderRedeploy](SetGliderRedeploy.md) |  |
| [SetMinimumDeployHeight](SetMinimumDeployHeight.md) |  |
| [SetAutoDeployHeight](SetAutoDeployHeight.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## Behavior in the editor
- Partially verified (v43.12, in the editor): `IsEnabled of fort_glide_component` → `no component`

## Notes
- In the editor (v43.12), this component was not attached anywhere: not to the player's character entity, not to the player entity, and not anywhere in the whole simulation. The default character did not use it in that version. Whether it takes effect if you `AddComponents` it yourself, or is meant only for a specific feature, is unverified.
- In a record from `v44.10`, the default character entity had this component (checked with one player).
