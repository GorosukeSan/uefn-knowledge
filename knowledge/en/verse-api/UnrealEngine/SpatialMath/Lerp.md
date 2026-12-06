# SpatialMath.Lerp

> Summary: Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that all arguments are finite. Returns `From*(1 - Parameter) + To*Parameter`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that all arguments are finite.
# Returns `From*(1 - Parameter) + To*Parameter`.
(/UnrealEngine.com/Temporary/SpatialMath:)Lerp<public>(From:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, To:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, Parameter:float)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that all arguments are finite.
# Returns `From*(1 - Parameter) + To*Parameter`.
(/UnrealEngine.com/Temporary/SpatialMath:)Lerp<public>(From:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, To:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Parameter:float)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Specification
- Parameter is not limited to 0-1 (outside that range it extrapolates). It does not fail.
- Partially verified (v43.12, in the editor): 0.25 → (2.5,5,7.5), 2.0 → (20,40,60), and -1.0 with vector2 → (-1,-3).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `vector3 (0,0,0)→(10,20,30) by 0.25 / 2.0, and vector2 by -1.0` → `v3@0.25=(X=2.500000,Y=5.000000,Z=7.500000) v3@2.0=(X=20.000000,Y=40.000000,Z=60.000000) v2@-1=(X=-1.000000,Y=-3.000000)`

## Notes
- For interpolating rotations, use [Slerp](Slerp.md) (this one fails outside 0 to 1).
- The same calculation as [Lerp](../../Verse/SpatialMath/Lerp.md) in `/Verse.org/SpatialMath`.

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
Midpoint(A:vector3, B:vector3)<reads>:vector3 = Lerp(A, B, 0.5)
```
