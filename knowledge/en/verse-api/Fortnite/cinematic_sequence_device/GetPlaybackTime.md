# cinematic_sequence_device.GetPlaybackTime

> Summary: Returns the playback position (in time/seconds) of the sequence.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the playback position (in time/seconds) of the sequence.
GetPlaybackTime<public>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetPlaybackTime` → `NaN`
