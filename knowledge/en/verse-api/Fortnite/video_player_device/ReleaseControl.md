# video_player_device.ReleaseControl

> Summary: If any streaming device has forced control of the stream, this will release it and play the highest priority stream in line.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# If any streaming device has forced control of the stream, this will release it and play the highest priority stream in line.
ReleaseControl<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
