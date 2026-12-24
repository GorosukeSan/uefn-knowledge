# stat_powerup_device.SetMagnitude

> Summary: Sets the *Magnitude* for this powerup, clamped to the Min and Max defined in the device. Will not apply to any currently applied effects. For the Stat Powerup, this is the value of the stat that the powerup will add or remove to a player that picks up the powerup.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the *Magnitude* for this powerup, clamped to the Min and Max defined in the device.
# Will not apply to any currently applied effects.
# For the Stat Powerup, this is the value of the stat that the powerup will add or remove to a player that picks up the powerup.
SetMagnitude<public>(Magnitude:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Notes
- Not reflected in effects that are already applied.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setmagnitude_example := class(creative_device):
    @editable
    Device:stat_powerup_device = stat_powerup_device{}

    OnBegin<override>()<suspends>:void =
        # Not applied to effects that have already been applied.
        Device.SetMagnitude(5.0)
```
