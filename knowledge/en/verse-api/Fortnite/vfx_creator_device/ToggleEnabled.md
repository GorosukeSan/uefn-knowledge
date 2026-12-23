# vfx_creator_device.ToggleEnabled

> Summary: Toggles between `Enable` and `Disable`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Toggles between `Enable` and `Disable`.
ToggleEnabled<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `ToggleEnabled ×2 → Enable` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

toggleenabled_example := class(creative_device):
    @editable
    Device:vfx_creator_device = vfx_creator_device{}

    OnBegin<override>()<suspends>:void =
        Device.ToggleEnabled()
```
