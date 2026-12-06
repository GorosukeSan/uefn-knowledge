# rotation.GetYawPitchRollDegrees

> Summary: Makes an `[]float` with three elements: * *yaw* degrees of `rotation` * *pitch* degrees of `rotation` * *roll* degrees of `rotation` using the conventions of `MakeRotationFromYawPitchRollDegrees`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
@vm_no_effect_token
# Makes an `[]float` with three elements:
# * *yaw* degrees of `rotation`
# * *pitch* degrees of `rotation`
# * *roll* degrees of `rotation`
# using the conventions of `MakeRotationFromYawPitchRollDegrees`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).(/UnrealEngine.com/Temporary/SpatialMath:)GetYawPitchRollDegrees<native><public>()<reads>:[]float
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Extension function: call `X.GetYawPitchRollDegrees(...)` on a value of `rotation`

## Specification
- Range: Yaw and Roll are -180 to 180, Pitch is -90 to 90. A rotation whose Pitch exceeds ±90 is returned with Yaw and Roll shifted by 180 (Pitch 100 → (180, 80, -180)).
- The convention is the same as `MakeRotationFromYawPitchRollDegrees` ([../SpatialMath/MakeRotationFromYawPitchRollDegrees.md](../SpatialMath/MakeRotationFromYawPitchRollDegrees.md)): Yaw is around +Z (positive turns right), Pitch is around the new Y (positive pitches the nose up), Roll is around the new X (positive is clockwise as seen from +X).
- `<reads>` (`@vm_no_effect_token`).
- Partially verified (range normalization): in-editor record (Yaw 200 → -160, Pitch 100 → (180, 80, -180)).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Read back MakeRotationFromYawPitchRollDegrees(10,20,30) / (200,0,0) / (0,100,0)` → `(10,20,30)->(10.000000,20.000000,30.000000) len=3 (200,0,0)->(-160.000000,0.000000,0.000000) (0,100,0)->(180.000000,80.000000,-180.000000)`

## Notes
- Yaw and Roll are normalized to -180 to 180 (Yaw 200 → -160). Pitch 100 is returned as (Yaw 180, Pitch 80, Roll -180).
- The return value is `[]float` (not a tuple). To get the elements, use `YPR[0]` in a failure context.
- Near Pitch ±90 (gimbal lock), the split between Yaw and Roll is not uniquely determined. In the editor record, Pitch -90 returned (90, -90, 0).
- `/Verse.org/SpatialMath` version returns a tuple: [../../Verse/rotation/GetYawPitchRollDegrees.md](../../Verse/rotation/GetYawPitchRollDegrees.md).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExYawDeg(R:rotation)<reads>:float =
    YPR := R.GetYawPitchRollDegrees()
    YPR[0] or 0.0
```
