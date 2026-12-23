# SpatialMath.RadiansToDegrees

> Summary: Returns degrees from `Radians`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Returns degrees from `Radians`.
(/UnrealEngine.com/Temporary/SpatialMath:)RadiansToDegrees<public>(Radians:float)<reads>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Specification
- v43.12: π → 180, π/2 → 90, -2π → -360.

## Behavior in the editor
- v44.00: `Pi / Pi/2 / -2Pi` → `pi=180.000000 halfPi=90.000000 -2pi=-360.000000`

## Notes
- `/Verse.org/SpatialMath` also has a function of the same name, [RadiansToDegrees](../../Verse/SpatialMath/RadiansToDegrees.md).
- It does not fit angles into -180 to 180 or similar.

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
AngleDegrees(A:rotation, B:rotation)<reads>:float = RadiansToDegrees(AngularDistance(A, B))
```
