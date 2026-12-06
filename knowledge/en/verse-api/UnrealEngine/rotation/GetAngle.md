# rotation.GetAngle

> Summary: Returns the radians of `rotation` around the axis of `rotation`. See also `GetAxis`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
@vm_no_effect_token
# Returns the radians of `rotation` around the axis of `rotation`. See also `GetAxis`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).GetAngle<native><public>()<reads>:float
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Extension function: call `X.GetAngle(...)` on a value of `rotation`

## Specification
- Partially verified: in-editor record (Z 300 degrees → 300 degrees, Z -60 degrees → 60 degrees).
- `<reads>`.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetAngle of Z axis 60 degrees / -60 degrees / identity rotation (converted to degrees)` → `z60=60.000000 z-60=60.000000 z300=300.000000 identity=0.000000`

## Notes
- The angle is not normalized to 0 to π. Axis Z with -60 degrees gives 60 degrees around the opposite axis, and axis Z with 300 degrees returns 300 degrees.
- When comparing 'how much it has rotated', convert to `2π - angle` if it exceeds π. For the difference between two rotations, use `AngularDistance` ([../SpatialMath/AngularDistance.md](../SpatialMath/AngularDistance.md)).
- `/Verse.org/SpatialMath` version: [../../Verse/rotation/GetAngleRadians.md](../../Verse/rotation/GetAngleRadians.md) / [GetAngleDegrees](../../Verse/rotation/GetAngleDegrees.md).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExAngleDeg(R:rotation)<reads>:float =
    RadiansToDegrees(R.GetAngle())
```
