# cinematic_sequence_device.SetPlayRate

> Summary: Set the playback rate of the sequence.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Set the playback rate of the sequence.
SetPlayRate<public>(PlayRate:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetPlayRate(2.0) → GetPlayRate, then restore` → `before=1.000000 after=2.000000`
