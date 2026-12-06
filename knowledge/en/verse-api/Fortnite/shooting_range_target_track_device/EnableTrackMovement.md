# shooting_range_target_track_device.EnableTrackMovement

> Summary: Enables movement on the track. This does not start the target moving, it only enables movement.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Enables movement on the track. This does not start the target moving, it only enables movement.
EnableTrackMovement<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `EnableTrackMovement → ActivateTrack → DeactivateTrack` → `no error`
