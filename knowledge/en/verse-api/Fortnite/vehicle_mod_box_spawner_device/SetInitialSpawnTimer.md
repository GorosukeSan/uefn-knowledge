# vehicle_mod_box_spawner_device.SetInitialSpawnTimer

> Summary: Set the remaining time (in seconds) on the initial spawn timer (clamped to a minimum of `0.0`). The device must be enabled. * Even if the initial spawn timer is not currently active, this sets its length.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Set the remaining time (in seconds) on the initial spawn timer (clamped to a minimum of `0.0`). The device must be enabled.
# * Even if the initial spawn timer is not currently active, this sets its length.
SetInitialSpawnTimer<public>(Time:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetInitialSpawnTimer(3.0) → GetInitialSpawnTimerLength, then restore` → `before=0.000000 after=3.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setinitialspawntimer_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetInitialSpawnTimer(3.0)
```
