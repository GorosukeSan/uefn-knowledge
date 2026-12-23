# shooting_range_target_track_device.HopUp

> Summary: Moves an active (standing upright) target attached to the track up slightly, in an effort to make it harder to hit
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Moves an active (standing upright) target attached to the track up slightly, in an effort to make it harder to hit
HopUp<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to the event and HopUp` → `hopUp=1 hopDown=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hopup_example := class(creative_device):
    @editable
    Device:shooting_range_target_track_device = shooting_range_target_track_device{}

    OnBegin<override>()<suspends>:void =
        Device.HopUp()
```
