# cinematic_sequence_device.SetPlaybackTime

> Summary: Set the playback position (in time/seconds) of the sequence.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Set the playback position (in time/seconds) of the sequence.
SetPlaybackTime<public>(PlaybackTime:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetPlaybackTime(0.5) / (9999) → position` → `set0.5: time=NaN frame=0 rate=1.000000 | set9999 -> NaN (length=0.000000)`
