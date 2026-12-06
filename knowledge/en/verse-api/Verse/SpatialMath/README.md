# SpatialMath (module-level functions and values)

> Summary: SpatialMath (module-level functions and values)
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/SpatialMath`

## Functions
| Function | Description (digest) |
| --- | --- |
| [MakeRotationRadians](MakeRotationRadians.md) | Makes a `rotation` from `Axis` and `Angle` in radians using a right-handed sign convention (e.g. a positive rotation aro |
| [MakeRotationDegrees](MakeRotationDegrees.md) | Degrees version of `MakeRotationRadians` |
| [MakeRotationFromYawPitchRollRadians](MakeRotationFromYawPitchRollRadians.md) | Makes a `rotation` by applying a pre-rotation of `YawAngle` followed by `PitchAngle` and then `RollAngle`, in that order |
| [MakeRotationFromYawPitchRollDegrees](MakeRotationFromYawPitchRollDegrees.md) | Degrees version of `MakeRotationFromYawPitchRollRadians` |
| [MakeRotationFromEulerRadians](MakeRotationFromEulerRadians.md) | Makes a `rotation` by applying a post-rotation of `LeftAxisAngle` followed by `UpAxisAngle` and then `ForwardAxisAngle ` |
| [MakeRotationFromEulerDegrees](MakeRotationFromEulerDegrees.md) | Degrees version of `MakeRotationFromEulerRadians` |
| [IdentityRotation](IdentityRotation.md) | Makes the identity `rotation`. |
| [Distance](Distance.md) | Returns the distance between `Rotation1` and `Rotation2`. The result will be between: * `0.0`, representing equivalent r |
| [AngularDistanceRadians](AngularDistanceRadians.md) | Returns the smallest angular distance between `Rotation1` and `Rotation2` in radians. |
| [AngularDistanceDegrees](AngularDistanceDegrees.md) | Degrees version of `AngularDistanceRadians`. |
| [operator'*'](operator_mul.md) | Apply a `PreRotation` to `PostRotation` as `v * PreRotation * PostRotation`. |
| [MakeShortestRotationBetween](MakeShortestRotationBetween.md) | Makes the smallest angular `rotation` from `InitialVector` to `FinalVector` two vectors of arbitrary length such that: ` |
| [Slerp](Slerp.md) | Used to perform spherical linear interpolation between `From` (when `Ratio = 0.0`) and `To` (when `Ratio = 1.0`). Expect |
| [ToString](ToString.md) | Makes a `string` representation of `rotation` in axis/degrees format with a right-handed sign convention. `ToString(Make |
| [DegreesToRadians](DegreesToRadians.md) | Returns radians from `Degrees`. |
| [RadiansToDegrees](RadiansToDegrees.md) | Returns degrees from `Radians`. |
| [ReflectVector](ReflectVector.md) | Makes a `vector3` by inverting the `SurfaceNormal` component of `Direction`. |
| [DotProduct](DotProduct.md) | Returns the dot product of `V1` and `V2`. |
| [CrossProductLeftHanded](CrossProductLeftHanded.md) | Returns the left-handed cross product of `V1` and `V2`. |
| [CrossProduct](CrossProduct.md) | Returns the right-handed cross product of `V1` and `V2`. |
| [DistanceSquared](DistanceSquared.md) | Returns the squared Euclidean distance between `V1` and `V2`. |
| [DistanceForwardLeft](DistanceForwardLeft.md) | Returns the 2-D Euclidean distance between `V1` and `V2` by ignoring the difference in `Up`. |
| [DistanceSquaredForwardLeft](DistanceSquaredForwardLeft.md) | Returns the squared 2-D Euclidean distance between `V1` and `V2` by ignoring their difference in `Up`. |
| [Lerp](Lerp.md) | Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expe |
| [prefix'-'](prefix_sub.md) | Makes a `vector3` by inverting the signs of `Operand`. |
| [operator'+'](operator_add.md) | Makes a `vector3` by component-wise addition of `Left` and `Right`. |
| [operator'-'](operator_sub.md) | Makes a `vector3` by component-wise subtraction of `Right` from `Left`. |
| [operator'/'](operator_div.md) | Makes a `vector3` by dividing the components of `Left` by `Right`. |
| [IsAlmostEqual](IsAlmostEqual.md) | Succeeds when each component of `V1` and `V2` are within `AbsoluteTolerance` of each other. |

## Coordinates and units
- The components are `Forward` (UE's X), `Left` (UE's −Y), and `Up` (UE's Z). → [vector3](../vector3/README.md)
- Angle functions have `Radians` / `Degrees` in their names. For conversion use [DegreesToRadians](DegreesToRadians.md) / [RadiansToDegrees](RadiansToDegrees.md).
- There are two cross products: [CrossProduct](CrossProduct.md) (Forward×Left=+Up) and [CrossProductLeftHanded](CrossProductLeftHanded.md) (−Up, the same direction as UE's X×Y=Z).

## Functions of vector3 and transform (implementation notes)
- For the vector3 extension functions (`Length`, `MakeUnitVector`, `IsFinite`, `IsAlmostZero` etc.), see [vector3](../vector3/README.md).
- Only `IsAlmostEqual`, `IsAlmostZero` and `IsFinite` fail (`<decides>`). `MakeUnitVector`, `ReflectVector` and `/` do not fail and return NaN / Inf (`MakeUnitVector` and `ReflectVector` of the `/UnrealEngine.com` version fail).

## Notes
- `/Verse.org/SpatialMath` and `/UnrealEngine.com/Temporary/SpatialMath` are different types. Even for functions with the same name, the component names (Forward/Left/Up versus X/Y/Z), the sign of Y, whether they can fail (`MakeUnitVector`, `ReflectVector`) and the direction of the cross product differ.
- Compare floating-point numbers with `IsAlmostEqual`, not `=`. NaN matches itself with `=`, so check with `IsFinite`.
