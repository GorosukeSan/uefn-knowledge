# rotation.UnrotateVector

> Summary: Makes a `vector3` by applying the inverse of `Rotation` to `Vector`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
@vm_no_effect_token
# Makes a `vector3` by applying the inverse of `Rotation` to `Vector`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).UnrotateVector<native><public>(Vector:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Extension function: call `X.UnrotateVector(...)` on a value of `rotation`

## Specification
- `<reads>`.
- Used to convert a world direction into a local one (a direction as seen from that rotation).
- Partially verified: editor record (Y → (1, 0, 0) at Yaw90; Invert gives the same as RotateVector).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `UnrotateVector Y with Yaw90 / Invert and then RotateVector` → `unrotate=(X=1.000000,Y=0.000000,Z=0.000000) invertThenRotate=(X=1.000000,Y=0.000000,Z=0.000000)`

## Notes
- `/Verse.org/SpatialMath` does not exist in `UnrotateVector` as of v43.12. Write it with `V * R.Invert()`.

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExUnrotateVector(R:rotation, WorldDir:vector3)<reads>:vector3 =
    R.UnrotateVector(WorldDir)
```
