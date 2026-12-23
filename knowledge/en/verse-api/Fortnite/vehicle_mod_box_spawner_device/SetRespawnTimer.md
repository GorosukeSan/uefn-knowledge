# vehicle_mod_box_spawner_device.SetRespawnTimer

> Summary: Set the remaining time (in seconds) on the respawn timer (clamped to a minimum of `0.0`). The device must be enabled. * This also sets the length of this device's future respawn timers.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Set the remaining time (in seconds) on the respawn timer (clamped to a minimum of `0.0`). The device must be enabled.
# * This also sets the length of this device's future respawn timers.
SetRespawnTimer<public>(Time:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetRespawnTimer(4.0) → GetRespawnTimerLength, then restore` → `before=30.000000 after=4.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setrespawntimer_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetRespawnTimer(10.0)
```
