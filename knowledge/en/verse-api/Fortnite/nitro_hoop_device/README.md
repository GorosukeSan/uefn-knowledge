# nitro_hoop_device

> Summary: Use to create a flaming hoop that accelerates and applies nitro to players and vehicles.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Use to create a flaming hoop that accelerates and applies nitro to players and vehicles.
nitro_hoop_device<public> := class<concrete><final>(creative_device_base):
    # Triggers when a player triggers the device.
    # Sends the triggering `agent`.
    PlayerTriggeredEvent<public>:listenable(agent) = external {}

    # Triggers when a vehicle triggers the device.
    # Sends the driver as the triggering `agent`. If the vehicle has no driver then `false` is returned.
    VehicleTriggeredEvent<public>:listenable(?agent) = external {}

    # Triggers when the device enters the cooldown state, becoming disabled.
    # This is not triggered by manually calling `Disable`.
    CooldownStartEvent<public>:listenable(tuple()) = external {}

    # Triggers when the device becomes enabled after being disabled, potentially through the cooldown state.
    EnabledEvent<public>:listenable(tuple()) = external {}

    # Enable the device. If the device is currently in the cooldown state, this also ends the cooldown state.
    Enable<public>():void = external {}

    # Disable the device. This causes the device to enter the cooldown state until the device is re-enabled by `Enable`, `DisallowCooldown`, or `Enable on Phase`.
    Disable<public>():void = external {}

    # Allow the device to enter the cooldown state after a player or vehicle triggers it.
    AllowCooldown<public>():void = external {}

    # Prevent the device from entering the cooldown state after use. Until `AllowCooldown` is called, triggering the device will not begin cooldown.
    # If the device is currently in the cooldown state, this ends the cooldown state and re-enables the device.
    DisallowCooldown<public>():void = external {}

    # Enter the cooldown state for `Seconds` seconds. If the device is already in the cooldown state, re-enable it after `Seconds` seconds.
    # `Seconds` is clamped to a minimum of `1.0`.
    StartCooldown<public>(Seconds:float):void = external {}

    # Succeeds if the device is currently enabled.
    # The device is not enabled if it is in the cooldown state, or has otherwise been manually disabled.
    IsEnabled<public>()<transacts><decides>:void = external {}

    # Return the default duration of the cooldown state in seconds.
    GetDefaultCooldownDuration<public>():float = external {}

    # Set the default duration of the cooldown state to `Seconds`.
    #  * `Seconds` is clamped between `1.0` and `60.0`.
    SetDefaultCooldownDuration<public>(Seconds:float):void = external {}

    # Return the duration of the cooldown delay in seconds. This is the delay between triggering a cooldown and entering the cooldown phase.
    GetCooldownDelay<public>():float = external {}

    # Set the duration of the cooldown delay to `Seconds`. This is the delay between triggering a cooldown and entering the cooldown phase.
    #  * The cooldown delay does not apply to cooldowns triggered by *StartCooldown* or *Disable*.
    #  * `Seconds` is clamped between `0.0` and `5.0`.
    SetCooldownDelay<public>(Seconds:float):void = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `PlayerTriggeredEvent` | `PlayerTriggeredEvent<public>:listenable(agent) = external {}` | Triggers when a player triggers the device. Sends the triggering `agent`. |
| `VehicleTriggeredEvent` | `VehicleTriggeredEvent<public>:listenable(?agent) = external {}` | Triggers when a vehicle triggers the device. Sends the driver as the triggering `agent`. If the vehicle has no driver then `false` is returned. |
| `CooldownStartEvent` | `CooldownStartEvent<public>:listenable(tuple()) = external {}` | Triggers when the device enters the cooldown state, becoming disabled. This is not triggered by manually calling `Disable`. |
| `EnabledEvent` | `EnabledEvent<public>:listenable(tuple()) = external {}` | Triggers when the device becomes enabled after being disabled, potentially through the cooldown state. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enable the device. If the device is currently in the cooldown state, this also ends the cooldown state. |
| [Disable](Disable.md) | Disable the device. This causes the device to enter the cooldown state until the device is re-enabled by `Enable`, `Disa |
| [AllowCooldown](AllowCooldown.md) | Allow the device to enter the cooldown state after a player or vehicle triggers it. |
| [DisallowCooldown](DisallowCooldown.md) | Prevent the device from entering the cooldown state after use. Until `AllowCooldown` is called, triggering the device wi |
| [StartCooldown](StartCooldown.md) | Enter the cooldown state for `Seconds` seconds. If the device is already in the cooldown state, re-enable it after `Seco |
| [IsEnabled](IsEnabled.md) | Succeeds if the device is currently enabled. The device is not enabled if it is in the cooldown state, or has otherwise |
| [GetDefaultCooldownDuration](GetDefaultCooldownDuration.md) | Return the default duration of the cooldown state in seconds. |
| [SetDefaultCooldownDuration](SetDefaultCooldownDuration.md) | Set the default duration of the cooldown state to `Seconds`. * `Seconds` is clamped between `1.0` and `60.0`. |
| [GetCooldownDelay](GetCooldownDelay.md) | Return the duration of the cooldown delay in seconds. This is the delay between triggering a cooldown and entering the c |
| [SetCooldownDelay](SetCooldownDelay.md) | Set the duration of the cooldown delay to `Seconds`. This is the delay between triggering a cooldown and entering the co |

## Behavior in the editor
<!-- CHK:BEGIN -->
