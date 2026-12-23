# nitro_hoop_device.SetCooldownDelay

> Summary: Set the duration of the cooldown delay to `Seconds`. This is the delay between triggering a cooldown and entering the cooldown phase. * The cooldown delay does not apply to cooldowns triggered by *StartCooldown* or *Disable*. * `Seconds` is clamped between `0.0` and `5.0`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Set the duration of the cooldown delay to `Seconds`. This is the delay between triggering a cooldown and entering the cooldown phase.
# * The cooldown delay does not apply to cooldowns triggered by *StartCooldown* or *Disable*.
# * `Seconds` is clamped between `0.0` and `5.0`.
SetCooldownDelay<public>(Seconds:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Notes
- Does not apply to cooldowns caused by *StartCooldown* or *Disable*. The value is clamped to the range `0.0` to `5.0`.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setcooldowndelay_example := class(creative_device):
    @editable
    Device:nitro_hoop_device = nitro_hoop_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetCooldownDelay(1.0)
```
