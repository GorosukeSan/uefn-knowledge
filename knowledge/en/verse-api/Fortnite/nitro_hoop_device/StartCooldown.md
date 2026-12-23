# nitro_hoop_device.StartCooldown

> Summary: Enter the cooldown state for `Seconds` seconds. If the device is already in the cooldown state, re-enable it after `Seconds` seconds. `Seconds` is clamped to a minimum of `1.0`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Enter the cooldown state for `Seconds` seconds. If the device is already in the cooldown state, re-enable it after `Seconds` seconds.
# `Seconds` is clamped to a minimum of `1.0`.
StartCooldown<public>(Seconds:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Notes
- `Seconds` can be fitted into a minimum of `1.0`.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

startcooldown_example := class(creative_device):
    @editable
    Device:nitro_hoop_device = nitro_hoop_device{}

    OnBegin<override>()<suspends>:void =
        # 5 秒間クールダウンに入れる。
        Device.StartCooldown(5.0)
```
