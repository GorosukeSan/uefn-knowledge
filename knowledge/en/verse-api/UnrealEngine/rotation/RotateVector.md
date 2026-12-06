# rotation.RotateVector

> Summary: Makes a `vector3` by applying `Rotation` to `Vector`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
@vm_no_effect_token
# Makes a `vector3` by applying `Rotation` to `Vector`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).RotateVector<native><public>(Vector:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Extension function: call `X.RotateVector(...)` on a value of `rotation`

## Specification
- Partially verified: editor record (Yaw90: (1,2,3) → (-2,1,3), Pitch90: → (-3,2,1), Roll90: → (1,3,-2)).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Rotate (1,2,3) with Yaw90 / Pitch90 / Roll90` → `yaw90=(X=-2.000000,Y=1.000000,Z=3.000000) pitch90=(X=-3.000000,Y=2.000000,Z=1.000000) roll90=(X=1.000000,Y=3.000000,Z=-2.000000)`

## Notes
- `GetLocalForward` / `GetLocalRight` / `GetLocalUp` are this function called with (1,0,0) / (0,1,0) / (0,0,1).
- In `/Verse.org/SpatialMath`: `V * R` (`operator'*'(Vector, Rotation)`). Pass vectors after swapping axes with `FromVector3`.

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExRotateVector(R:rotation)<reads>:vector3 =
    R.RotateVector(vector3{X := 1.0, Y := 2.0, Z := 3.0})
```
