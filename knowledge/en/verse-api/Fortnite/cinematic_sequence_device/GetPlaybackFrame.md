# cinematic_sequence_device.GetPlaybackFrame

> Summary: Returns the playback position (in frames) of the sequence.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the playback position (in frames) of the sequence.
GetPlaybackFrame<public>()<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetPlaybackFrame` → `0`
