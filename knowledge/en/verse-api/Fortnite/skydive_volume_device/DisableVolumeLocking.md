# skydive_volume_device.DisableVolumeLocking

> Summary: Disables volume locking which prevents users from leaving the volume once they've entered.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disables volume locking which prevents users from leaving the volume once they've entered.
DisableVolumeLocking<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `IsInVolume and GetAgentsInVolume outside → TeleportTo inside → 0.5 seconds → the same and events → move back → 0.5 seconds → the same and events → EnableVolumeLocking → DisableVolumeLocking` → `outside in=0 n=0 | inside in=1 n=1 ev=enter,occupied | back in=0 n=0 ev=exit,emptied`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disablevolumelocking_example := class(creative_device):
    @editable
    Device:skydive_volume_device = skydive_volume_device{}

    OnBegin<override>()<suspends>:void =
        Device.DisableVolumeLocking()
```
