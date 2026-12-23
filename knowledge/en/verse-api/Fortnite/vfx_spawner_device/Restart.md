# vfx_spawner_device.Restart

> Summary: Restarts the VFX. Triggers the VFX if it's Burst VFX.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Restarts the VFX. Triggers the VFX if it's Burst VFX.
Restart<native><public>():void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Restart → Disable → Enable` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

restart_example := class(creative_device):
    @editable
    Device:vfx_spawner_device = vfx_spawner_device{}

    OnBegin<override>()<suspends>:void =
        # バーストの VFX を再生し直す。
        Device.Restart()
```
