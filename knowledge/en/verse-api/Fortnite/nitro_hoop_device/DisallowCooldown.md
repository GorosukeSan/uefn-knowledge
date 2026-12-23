# nitro_hoop_device.DisallowCooldown

> Summary: Prevent the device from entering the cooldown state after use. Until `AllowCooldown` is called, triggering the device will not begin cooldown. If the device is currently in the cooldown state, this ends the cooldown state and re-enables the device.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Prevent the device from entering the cooldown state after use. Until `AllowCooldown` is called, triggering the device will not begin cooldown.
# If the device is currently in the cooldown state, this ends the cooldown state and re-enables the device.
DisallowCooldown<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disallowcooldown_example := class(creative_device):
    @editable
    Device:nitro_hoop_device = nitro_hoop_device{}

    OnBegin<override>()<suspends>:void =
        Device.DisallowCooldown()
```
