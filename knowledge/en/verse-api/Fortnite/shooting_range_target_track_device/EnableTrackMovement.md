# shooting_range_target_track_device.EnableTrackMovement

> Summary: Enables movement on the track. This does not start the target moving, it only enables movement.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Enables movement on the track. This does not start the target moving, it only enables movement.
EnableTrackMovement<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `EnableTrackMovement → ActivateTrack → DeactivateTrack` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

enabletrackmovement_example := class(creative_device):
    @editable
    Device:shooting_range_target_track_device = shooting_range_target_track_device{}

    OnBegin<override>()<suspends>:void =
        # 移動を有効にしても動き出さないので、MoveToEnd で動かす。
        Device.EnableTrackMovement()
        Device.MoveToEnd()
```
