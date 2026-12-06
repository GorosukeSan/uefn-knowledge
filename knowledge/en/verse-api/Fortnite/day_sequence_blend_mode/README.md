# day_sequence_blend_mode

> Summary: Used with `day_sequence_device.BlendMode` to define how the device blends its settings when `IsVolumeEnabled` is `true`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
# Used with `day_sequence_device.BlendMode` to define how the device blends its settings when `IsVolumeEnabled` is `true`.
day_sequence_blend_mode<public> := enum<open>:
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)

## Values
```verse
Global  # Blend weight is always `1.0`.
Volume  # Blend weight moves between `0.0` and `1.0` according to how far the blend target is from the volume boundary.
Time  # Blend weight moves between `0.0` and `1.0` at a fixed rate after the blend target crosses the volume boundary.
```
