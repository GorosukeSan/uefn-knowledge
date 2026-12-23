# shooting_range_target_track_device.DisableTrackMovement

> Summary: Disables movement on the track. This prevents any movement from occurring, until track movement is enabled again.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disables movement on the track. This prevents any movement from occurring, until track movement is enabled again.
DisableTrackMovement<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `DisableTrackMovement → EnableTrackMovement` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disabletrackmovement_example := class(creative_device):
    @editable
    Device:shooting_range_target_track_device = shooting_range_target_track_device{}

    OnBegin<override>()<suspends>:void =
        Device.DisableTrackMovement()
```
