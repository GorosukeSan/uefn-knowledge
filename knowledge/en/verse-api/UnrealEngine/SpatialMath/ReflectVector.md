# SpatialMath.ReflectVector

> Summary: Makes a `vector2` by inverting the `SurfaceNormal` component of `Direction`. Fails if `not SurfaceNormal.MakeUnitVector[]`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Makes a `vector2` by inverting the `SurfaceNormal` component of `Direction`.
# Fails if `not SurfaceNormal.MakeUnitVector[]`.
(/UnrealEngine.com/Temporary/SpatialMath:)ReflectVector<public>(Direction:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, SurfaceNormal:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<decides><reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector3` by inverting the `SurfaceNormal` component of `Direction`.
# Fails if `not SurfaceNormal.MakeUnitVector[]`.
(/UnrealEngine.com/Temporary/SpatialMath:)ReflectVector<public>(Direction:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, SurfaceNormal:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<decides><reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

- Overloads: 2

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Specification
```verse
ReflectVector<public>(Direction:vector3, SurfaceNormal:vector3)<reads><decides>:vector3=
    Direction.X <> 0.0 or Direction.Y <> 0.0 or Direction.Z <> 0.0
    SafeNormal := SurfaceNormal.MakeUnitVector[]
    Direction - 2 * DotProduct(Direction, SafeNormal) * SafeNormal
```
- The normal is normalized internally, so its length does not matter.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Boundary inputs: reflect a non-unit normal along the diagonal direction (1,1,0) (length √2) / (3,3,0), small (0,0,0.0001) and (0,0,1e-12), negative direction (0,0,-2), large (0,0,100), with 0.5, and compare with the normalized normal` → `dir(1,0,-1) | unit (1,1,0)/sqrt2=(X=-0.000000,Y=-1.000000,Z=-1.000000) | (1,1,0)=(X=0.000000,Y=-1.000000,Z=-1.000000) | (3,3,0)=(X=-0.000000,Y=-1.000000,Z=-1.000000) | (0,0,0.5)=(X=1.000000,Y=0.000000,Z=1.000000) | (0,0,0.0001)=(X=1.000000,Y=0.000000,Z=1.000000) | (0,0,1e-12)=fail | (0,0,-2)=(X=1.000000,Y=0.000000,Z=1.000000) | (0,0,100)=(X=1.000000,Y=0.000000,Z=1.000000) | zero=fail`
- Partially verified (v44.00, in the editor): `Another API and round trip: reflect twice with a normal of length 2 and check it returns to the original, vector2 (zero normal and small normal), and change the length of the same normal with ReflectVector on the Verse.org side` → `old SpatialMath: vector3 dir(1,2,-3) normal(0,0,2) once=(X=1.000000,Y=2.000000,Z=3.000000) twice=(X=1.000000,Y=2.000000,Z=-3.000000) | vector2 dir(1,-1) normal(0,2)=(X=1.000000,Y=1.000000) normal(0,0.001)=(X=1.000000,Y=1.000000) zero=fail | Verse.org ReflectVector dir(F=1,U=-1): normalU=1 -> (L=0.000000,U=1.000000,F=1.000000) normalU=2 -> (L=0.000000,U=1.000000,F=1.000000) normalU=0.5 -> (L=0.000000,U=1.000000,F=1.000000) normalU=0 -> (L=NaN,U=NaN,F=NaN)`
- Partially verified (v44.00, in the editor): `Reflect vector3 (1,0,-1) with normal (0,0,1) / (0,0,2) / zero` → `unitNormal=(X=1.000000,Y=0.000000,Z=1.000000) normal2=(X=1.000000,Y=0.000000,Z=1.000000) zeroNormal=fail v2=(X=1.000000,Y=1.000000)`

## Notes
- The normal does not have to be a unit vector. A normal of (0,0,2) gives the same reflection as (0,0,1). A normal of length 1e-12 fails, the same as zero.
- The "discrepancy" between the two in-editor records is explained by the fact that the normal check is a per-component absolute value of 1e-8: (0,0,1e-12) fails and (0,0,0.0001) succeeds. The first record simply did not try 1e-12, so there is no contradiction (partially verified by the in-editor records).
- [ReflectVector](../../Verse/SpatialMath/ReflectVector.md) in `/Verse.org/SpatialMath` does not fail (it has no `<decides>`). With a zero normal it gives NaN (in-editor record).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
Bounce(Velocity:vector3, Normal:vector3)<reads>:vector3 =
    if (R := ReflectVector[Velocity, Normal]) then R else Velocity
```
