# shooting_range_target_track_device.Reset

> Summary: Resets the target to its initial settings.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Resets the target to its initial settings.
(/Fortnite.com/Devices/shooting_range_target_track_device:)Reset<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `PopDown → subscribe to the event and Reset` → `reset after PopDown: popUp=1 popDown=0`
