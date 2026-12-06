# rotation.GetAxis

> Summary: Makes a `vector3` from the axis of `rotation`. If `rotation` is nearly identity, this will return the +X axis. See also `GetAngle`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
@vm_no_effect_token
# Makes a `vector3` from the axis of `rotation`.
# If `rotation` is nearly identity, this will return the +X axis. See also `GetAngle`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).(/UnrealEngine.com/Temporary/SpatialMath:)GetAxis<native><public>()<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Extension function: call `X.GetAxis(...)` on a value of `rotation`

## Specification
- The sign of the rotation direction goes into the axis: -60 degrees around the Z axis is returned as axis (0, 0, -1) and angle 60 degrees.
- The axis and angle convention is the same as `MakeRotation` (a positive angle around +Z turns +X → +Y).
- `<reads>`.
- Partially verified: editor record (Z60 → (0,0,1), Z-60 → (0,0,-1), identity rotation → (1,0,0)).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetAxis of Z axis 60 degrees / Z axis -60 degrees / identity rotation` → `z60=(X=0.000000,Y=0.000000,Z=1.000000) z-60=(X=0.000000,Y=0.000000,Z=-1.000000) identity=(X=1.000000,Y=0.000000,Z=0.000000)`

## Notes
- It cannot be used to test whether a rotation is the identity (even a nearly-identity rotation just returns +X). Look at the angle with `GetAngle`.
- Depending on the sign of the quaternion (q and -q are the same rotation), the same rotation can be returned with the axis reversed and the angle 2π - θ (see `GetAngle`).
- `/Verse.org/SpatialMath` version: [../../Verse/rotation/GetAxis.md](../../Verse/rotation/GetAxis.md) (the digest describes it as the axis for a right-handed angle, +Forward for a near-identity rotation).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExAxis(R:rotation)<reads>:vector3 =
    R.GetAxis()
```
