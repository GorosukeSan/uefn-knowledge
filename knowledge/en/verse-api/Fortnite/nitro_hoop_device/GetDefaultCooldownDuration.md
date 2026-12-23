# nitro_hoop_device.GetDefaultCooldownDuration

> Summary: Return the default duration of the cooldown state in seconds.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Return the default duration of the cooldown state in seconds.
GetDefaultCooldownDuration<public>():float = external {}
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

getdefaultcooldownduration_example := class(creative_device):
    @editable
    Device:nitro_hoop_device = nitro_hoop_device{}

    OnBegin<override>()<suspends>:void =
        Print("既定のクールダウン {Device.GetDefaultCooldownDuration()} 秒")
```
