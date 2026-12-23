# movement_modulator_device

> Summary: Used to temporarily modify the speed of `agent`s and vehicles.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to temporarily modify the speed of `agent`s and vehicles.
movement_modulator_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device is activated by an `agent`.
    # Sends the `agent` that activated this device.
    ActivationEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Activates this device's movement effect on `Agent`.
    Activate<public>(Agent:agent):void = external {}

    # Removes the movement effect from `Agent`.
    Deactivate<public>(Agent:agent)<transacts>:void = external {}

    # Removes the movement effect from all Agents.
    DeactivateForAll<public>()<transacts>:void = external {}

    # The speed multiplier and duration effect that is applied to the agent or piloted vehicle when the device is stepped on.
    # If false, no speed effect is applied.
    var Speed<public>:?movement_modulator_speed = external {}

    # The impulse effect that is applied to an agent who steps on the device.
    # If a value is not specified, no impulse is applied.
    var Impulse<public>:?movement_modulator_impulse = external {}

    # The time, in seconds, after the device is activated before it can be activated again.
    # A negative value means that the device never resets.
    var ResetDelay<public>:float = external {}

    # Determines if players who step on the device`s base can activate the device.
    var ShouldAffectPlayers<public>:logic = external {}

    # Determines if non-player agents who step on the device`s base can activate the device.
    var ShouldAffectNPCs<public>:logic = external {}

    # Determines if the base is visible.
    var ShouldShowBase<public>:logic = external {}

    # Determines if the VFX are visible.
    var ShouldPlayBaseVisualEffects<public>:logic = external {}

    # Determines if the device`s base has collision. Only affects collision if visible.
    var DoesBaseCollide<public>:logic = external {}

    # Determines if audio and visual effects are applied to agents when the device is activated.
    var ShouldPlayActivateEffects<public>:logic = external {}

    # Changes the color of the device`s base. A color with a `NaN`, `Inf` or `-Inf` channel is ignored.
    var BaseColor<public>:color = external {}

    # Clears movement speed effects from the provided `Agent` applied by this device.
    # This does not affect velocity or impulses.
    ClearMovementSpeed<public>(Agent:agent):void = external {}

    # Applies the provided `SpeedEffect` to the `Agent`.
    ApplyMovementSpeed<public>(Agent:agent, MovementSpeed:movement_modulator_speed):void = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ActivationEvent` | `ActivationEvent<public>:listenable(agent) = external {}` | Signaled when this device is activated by an `agent`. Sends the `agent` that activated this device. |
| `Speed` | `var Speed<public>:?movement_modulator_speed = external {}` | The speed multiplier and duration effect that is applied to the agent or piloted vehicle when the device is stepped on. If false, no speed effect is applied. |
| `Impulse` | `var Impulse<public>:?movement_modulator_impulse = external {}` | The impulse effect that is applied to an agent who steps on the device. If a value is not specified, no impulse is applied. |
| `ResetDelay` | `var ResetDelay<public>:float = external {}` | The time, in seconds, after the device is activated before it can be activated again. A negative value means that the device never resets. |
| `ShouldAffectPlayers` | `var ShouldAffectPlayers<public>:logic = external {}` | Determines if players who step on the device`s base can activate the device. |
| `ShouldAffectNPCs` | `var ShouldAffectNPCs<public>:logic = external {}` | Determines if non-player agents who step on the device`s base can activate the device. |
| `ShouldShowBase` | `var ShouldShowBase<public>:logic = external {}` | Determines if the base is visible. |
| `ShouldPlayBaseVisualEffects` | `var ShouldPlayBaseVisualEffects<public>:logic = external {}` | Determines if the VFX are visible. |
| `DoesBaseCollide` | `var DoesBaseCollide<public>:logic = external {}` | Determines if the device`s base has collision. Only affects collision if visible. |
| `ShouldPlayActivateEffects` | `var ShouldPlayActivateEffects<public>:logic = external {}` | Determines if audio and visual effects are applied to agents when the device is activated. |
| `BaseColor` | `var BaseColor<public>:color = external {}` | Changes the color of the device`s base. A color with a `NaN`, `Inf` or `-Inf` channel is ignored. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Activate](Activate.md) | Activates this device's movement effect on `Agent`. |
| [Deactivate](Deactivate.md) | Removes the movement effect from `Agent`. |
| [DeactivateForAll](DeactivateForAll.md) | Removes the movement effect from all Agents. |
| [ClearMovementSpeed](ClearMovementSpeed.md) | Clears movement speed effects from the provided `Agent` applied by this device. This does not affect velocity or impulse |
| [ApplyMovementSpeed](ApplyMovementSpeed.md) | Applies the provided `SpeedEffect` to the `Agent`. |

## Behavior in the editor
<!-- CHK:BEGIN -->
