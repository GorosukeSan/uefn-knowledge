# health_powerup_device

> Summary: A powerup that restores health or shield to the player who picks it up.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for healing items in a combat area. To heal players for as long as they stay close, use [campfire_device](../campfire_device/README.md).

Spawning, duration and granting from code are shared by all powerups and covered in [powerup_device](../powerup_device/README.md).

## How to use it
The powerup comes back 20 seconds after it is taken. It heals less each time, so long fights get harder.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

shrinking_heal_device := class(creative_device):

    @editable
    HealthPack:health_powerup_device = health_powerup_device{}

    @editable
    RespawnSeconds:float = 20.0

    OnBegin<override>()<suspends>:void =
        HealthPack.SetMagnitude(100.0)
        HealthPack.Spawn()
        loop:
            HealthPack.ItemPickedUpEvent.Await()
            Sleep(RespawnSeconds)
            # Never less than 20
            HealthPack.SetMagnitude(Max(20.0, HealthPack.GetMagnitude() - 20.0))
            HealthPack.Spawn()
```

*Respawn* in the Details panel is on by default and brings the powerup back 15 seconds after it is taken. Turn it off when your code decides the timing and the amount.

`SetMagnitude` takes the amount of health or shield. Effects already applied do not change.

## Declaration
```verse
# Used to regenerate an `agent`'s health and/or shields.
health_powerup_device<public> := class<concrete><final>(powerup_device):
    # Sets the *Magnitude* for this powerup, clamped to the Min and Max defined in the device.
    # Will not apply to any currently applied effects.
    # For the Health Powerup, this is the amount of health or shield that the powerup will add or remove,
    SetMagnitude<public>(Magnitude:float):void = external {}

    # Returns the current *Magnitude* for the powerup.
    # For the Health Powerup, this is the amount of health or shield that the powerup will add or remove,
    GetMagnitude<public>()<transacts>:float = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `SetMagnitude` | Sets the amount of health or shield to add or remove, clamped to the minimum and maximum of the device. Effects already applied do not change. |
| `GetMagnitude` | Returns the amount of health or shield to add or remove. |

## Related
- [powerup_device](../powerup_device/README.md)
