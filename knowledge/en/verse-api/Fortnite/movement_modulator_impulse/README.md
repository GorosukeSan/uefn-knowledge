# movement_modulator_impulse

> Summary: Used by `movement_modulator_device.Impulse` to set the impulse effect.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used by `movement_modulator_device.Impulse` to set the impulse effect.
movement_modulator_impulse<public> := class:
    # An impulse applied relative to the forward of the device or agent, as defined by `ShouldUseInstigatorForward`. Only forward and up are applied.
    var Impulse<public>:(/Verse.org/SpatialMath:)vector3 = external {}

    # Determines if the `Impulse.Up` applies to physical creative_props.
    var ShouldApplyUpwardImpulseToProps<public>:logic = external {}

    # If true, `Impulse` is applied relative to the instigator`s forward.
    # If false, `Impulse` is applied relative to the device`s forward.
    var ShouldUseInstigatorForward<public>:logic = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Impulse` | `var Impulse<public>:(/Verse.org/SpatialMath:)vector3 = external {}` | An impulse applied relative to the forward of the device or agent, as defined by `ShouldUseInstigatorForward`. Only forward and up are applied. |
| `ShouldApplyUpwardImpulseToProps` | `var ShouldApplyUpwardImpulseToProps<public>:logic = external {}` | Determines if the `Impulse.Up` applies to physical creative_props. |
| `ShouldUseInstigatorForward` | `var ShouldUseInstigatorForward<public>:logic = external {}` | If true, `Impulse` is applied relative to the instigator`s forward. If false, `Impulse` is applied relative to the device`s forward. |

## Behavior in the editor
(Unverified)
