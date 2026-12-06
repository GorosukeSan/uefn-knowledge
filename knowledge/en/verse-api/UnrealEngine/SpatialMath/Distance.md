# SpatialMath.Distance

> Summary: Returns the 'distance' between `Rotation1` and `Rotation2`. The result will be between: * `0.0`, representing equivalent rotations and * `1.0` representing rotations which are 180 degrees apart (i.e., the shortest rotation between them is 180 degrees around some axis).
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
@vm_no_effect_token
# Returns the 'distance' between `Rotation1` and `Rotation2`. The result will be between:
# * `0.0`, representing equivalent rotations and
# * `1.0` representing rotations which are 180 degrees apart (i.e., the shortest rotation between them is 180 degrees around some axis).
(/UnrealEngine.com/Temporary/SpatialMath:)Distance<native><public>(Rotation1:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, Rotation2:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<reads>:float

# Returns the Euclidean distance between `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)Distance<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<reads>:float = external {}

# Returns the Euclidean distance between `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)Distance<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:float = external {}
```

- Overloads: 3

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Length / LengthXY / DistanceXY / Dot / Cross / MakeUnitVector of (3,4,12), and MakeUnitVector of zero` → `len=13.000000 xy=5.000000 distXY=5.000000 dot=3.000000 cross=(X=0.000000,Y=0.000000,Z=1.000000) unit=(X=0.230769,Y=0.307692,Z=0.923077) zeroUnit=fail`

## Notes
- To compare by angle, use [AngularDistance](AngularDistance.md) (radians).
- To compare distances only, compare `DistanceSquared` with the square of the radius, which avoids `Sqrt`.
- For the horizontal distance, see [DistanceXY](DistanceXY.md).
- [Distance](../../Verse/SpatialMath/Distance.md) in `/Verse.org/SpatialMath` also has a rotation version and a vector3 version.

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
IsWithin(A:vector3, B:vector3, Radius:float)<reads><decides>:void =
    DistanceSquared(A, B) <= Radius * Radius
```
