# rotation.IsFinite

> Summary: Returns `Rotation` if it does not contain `NaN`, `Inf` or `-Inf`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Returns `Rotation` if it does not contain `NaN`, `Inf` or `-Inf`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).(/UnrealEngine.com/Temporary/SpatialMath:)IsFinite<native><public>()<decides><converges>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<converges>`: A pure computation that always terminates
- Extension function: call `X.IsFinite(...)` on a value of `rotation`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsFinite[] of the identity rotation / Yaw90` → `identity=ok yaw90=ok`

## Notes
- `/Verse.org/SpatialMath` version: [../../Verse/rotation/IsFinite.md](../../Verse/rotation/IsFinite.md).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExRotFinite(R:rotation)<computes><decides>:rotation =
    R.IsFinite[]
```
