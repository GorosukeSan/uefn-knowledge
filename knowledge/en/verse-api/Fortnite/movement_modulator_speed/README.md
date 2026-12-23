# movement_modulator_speed

> Summary: Used by `movement_modulator_device.Speed` to set the speed multiplier and duration of the speed effect.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used by `movement_modulator_device.Speed` to set the speed multiplier and duration of the speed effect.
movement_modulator_speed<public> := class:
    # The `SpeedMultiplier` value that is applied to the default speed of the affected agent on activation.
    # An agent under the effects of the device will not have the new value applied, if this changes.
    var SpeedMultiplier<public>:float = external {}

    # The time, in seconds, the speed effect lasts on the agent.
    var Duration<public>:float = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `SpeedMultiplier` | `var SpeedMultiplier<public>:float = external {}` | The `SpeedMultiplier` value that is applied to the default speed of the affected agent on activation. An agent under the effects of the device will not have the |
| `Duration` | `var Duration<public>:float = external {}` | The time, in seconds, the speed effect lasts on the agent. |

## Behavior in the editor
(Unverified)
