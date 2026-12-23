# nitro_hoop_device.GetCooldownDelay

> Summary: Return the duration of the cooldown delay in seconds. This is the delay between triggering a cooldown and entering the cooldown phase.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Return the duration of the cooldown delay in seconds. This is the delay between triggering a cooldown and entering the cooldown phase.
GetCooldownDelay<public>():float = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getcooldowndelay_example := class(creative_device):
    @editable
    Device:nitro_hoop_device = nitro_hoop_device{}

    OnBegin<override>()<suspends>:void =
        Print("クールダウンまでの遅延 {Device.GetCooldownDelay()} 秒")
```
