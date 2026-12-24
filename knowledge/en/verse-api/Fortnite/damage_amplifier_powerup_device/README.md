# damage_amplifier_powerup_device

> Summary: A powerup that multiplies the damage a player deals for a while, whatever weapon they are using.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for a pickup worth fighting over, or to help the team that is behind. It cannot boost one weapon only.

Spawning, duration and granting from code are shared by all powerups and covered in [powerup_device](../powerup_device/README.md). This page is about the multiplier.

## How to use it
Each use of the altar raises the multiplier by 0.5.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

power_altar_device := class(creative_device):

    @editable
    AltarButton:button_device = button_device{}

    @editable
    DamageBoost:damage_amplifier_powerup_device = damage_amplifier_powerup_device{}

    OnBegin<override>()<suspends>:void =
        DamageBoost.SetMagnitude(1.5)
        DamageBoost.SetDuration(20.0)
        loop:
            Agent := AltarButton.InteractedWithEvent.Await()
            DamageBoost.Pickup(Agent)
            # The next player gets a little more
            DamageBoost.SetMagnitude(DamageBoost.GetMagnitude() + 0.5)
```

As placed, the powerup also appears on the island when the game starts, and anyone who touches it picks it up. If only code should grant it, place the device where players cannot reach it.

`SetMagnitude` takes the damage multiplier, so `2.0` doubles the damage. The defaults were double damage for three seconds (v44.00). Values above the device's maximum are clamped to it, and a negative value became 0 (v44.00).

Changing the multiplier does not affect players who already have the effect. Call `SetMagnitude` first and `Pickup` after it, as in the example.

## Declaration
```verse
# Used to amplify an `agent`'s damage temporarily. This applies to any weapon the `agent` is using at the time of the powerup.
damage_amplifier_powerup_device<public> := class<concrete><final>(powerup_device):
    # Sets the *Magnitude* for this powerup, clamped to the Min and Max defined in the device.
    # Will not apply to any currently applied effects.
    # For the Damage Amplifier Powerup, this is the damage multiplier.
    SetMagnitude<public>(Magnitude:float):void = external {}

    # Returns the current *Magnitude* for the powerup.
    # For the Damage Amplifier Powerup, this is the damage multiplier.
    GetMagnitude<public>()<transacts>:float = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `SetMagnitude` | Sets the damage multiplier, clamped to the minimum and maximum of the device. Effects already applied do not change. |
| `GetMagnitude` | Returns the damage multiplier. |

## Related
- [powerup_device](../powerup_device/README.md)
