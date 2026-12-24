# nitro_hoop_device

> Summary: A flaming hoop that accelerates players and vehicles and applies nitro. Verse can control how it rests after use (the cooldown).
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
It is an accelerator to place along a course. To launch things upward on touch, use [bouncer_device](../bouncer_device/README.md). If only Rocket Racing vehicles matter, use [boost_pad_rocketracing_device](../boost_pad_rocketracing_device/README.md).

What sets it apart is the cooldown: you can make a contest where only the first one through benefits.

## How to use it
When someone passes, the hoop waits a moment (the cooldown delay) and then cannot be used for a set time. This hoop normally works once every 8 seconds, but is free for all for 15 seconds after a button press.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hoop_bonus_time_device := class(creative_device):

    @editable
    Hoop:nitro_hoop_device = nitro_hoop_device{}

    @editable
    BonusButton:button_device = button_device{}

    @editable
    BonusSeconds:float = 15.0

    OnBegin<override>()<suspends>:void =
        Hoop.SetDefaultCooldownDuration(8.0)
        Hoop.SetCooldownDelay(0.5)
        # Cooldown is off by default, so turn it on here
        Hoop.AllowCooldown()
        loop:
            BonusButton.InteractedWithEvent.Await()
            # Usable from here, even if it was resting
            Hoop.DisallowCooldown()
            Sleep(BonusSeconds)
            Hoop.AllowCooldown()
```

The delay is 0.5 seconds so that a teammate right behind can pass too. With `0.0`, the hoop closes as soon as the first one passes.

Cooldown is off by default (*Enable Cooldown*). Without the first `AllowCooldown`, the hoop never rests, even though you set the length.

`DisallowCooldown` does more than prevent future cooldowns: if the hoop is resting now, it comes back at once. That is why it works from the moment the button is pressed.

### Making it rest yourself
`StartCooldown(seconds)` rests the hoop once, for the length you give. If it is already resting, it comes back that many seconds from the call. To decide the moment of return yourself, use `Disable` and `Enable`.

### Knowing who passed
Passing on foot sends `PlayerTriggeredEvent`, and passing in a vehicle sends `VehicleTriggeredEvent`. Subscribe to both to react to both. The vehicle event sends `false` when there is no driver.

## Behavior and notes
- The default cooldown is clamped to 1-60 seconds and the delay to 0-5 seconds. `StartCooldown` has a minimum of 1 second.
- The delay only applies to cooldowns caused by a player or vehicle passing. With `StartCooldown` and `Disable`, the hoop stops at once.
- `CooldownStartEvent` does not arrive when you call `Disable`. `EnabledEvent` arrives both when a cooldown ends and when you call `Enable`.
- A negative power in the advanced settings lets you build a one-way hoop ([classic device notes](../../../uefn/04_Gameplay_Platform/ClassicDeviceBehaviorNotes.md)).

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
| Field | Type | Description |
| --- | --- | --- |
| `PlayerTriggeredEvent` | `listenable(agent)` | Arrives when a player passes. Sends that `agent`. |
| `VehicleTriggeredEvent` | `listenable(?agent)` | Arrives when a vehicle passes. Sends the driver, or `false` if there is none. |
| `CooldownStartEvent` | `listenable(tuple())` | Arrives when the cooldown starts. Not sent by `Disable`. |
| `EnabledEvent` | `listenable(tuple())` | Arrives when the hoop becomes usable again. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the hoop, ending a cooldown in progress. |
| `Disable` | Keeps the hoop unusable until it is re-enabled. |
| `AllowCooldown` | Lets the hoop enter the cooldown after use. |
| `DisallowCooldown` | Stops the hoop from entering the cooldown, and ends one in progress. |
| `StartCooldown` | Starts a cooldown of the given length (at least 1 second). |
| `IsEnabled` | Succeeds if usable now. Fails during a cooldown. |
| `GetDefaultCooldownDuration` | Returns the default cooldown in seconds. |
| `SetDefaultCooldownDuration` | Sets the default cooldown in seconds (1-60). |
| `GetCooldownDelay` | Returns the delay before the cooldown starts, in seconds. |
| `SetCooldownDelay` | Sets the delay before the cooldown starts, in seconds (0-5). |
