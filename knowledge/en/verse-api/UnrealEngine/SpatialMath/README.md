# SpatialMath (module-level functions and values)

> Summary: SpatialMath (module-level functions and values)
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Values
| Name | Declaration | Description (digest) |
| --- | --- | --- |
| `vector2` | `(/UnrealEngine.com/Temporary/SpatialMath:)vector2<public> := (/UnrealEngine.com/Temporary/UI:)vector2` | 2-dimensional vector with `float` components. |
| `vector2i` | `(/UnrealEngine.com/Temporary/SpatialMath:)vector2i<public> := (/UnrealEngine.com/Temporary/UI:)vector2i` | 2-dimensional vector with `int` components. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [MakeRotation](MakeRotation.md) | Makes a `rotation` from `Axis` and `AngleRadians` using a left-handed sign convention (e.g. a positive rotation around + |
| [MakeRotationFromYawPitchRollDegrees](MakeRotationFromYawPitchRollDegrees.md) | Makes a `rotation` by applying `YawRightDegrees`, `PitchUpDegrees`, and `RollClockwiseDegrees`, in that order: * first a |
| [IdentityRotation](IdentityRotation.md) | Makes the identity `rotation`. |
| [Distance](Distance.md) | Returns the 'distance' between `Rotation1` and `Rotation2`. The result will be between: * `0.0`, representing equivalent |
| [AngularDistance](AngularDistance.md) | Returns the 'smallest angular distance' between `Rotation1` and `Rotation2` in radians. |
| [MakeShortestRotationBetween](MakeShortestRotationBetween.md) | Makes the smallest angular `rotation` from `InitialRotation` to `FinalRotation` such that: `InitialRotation.RotateBy(Mak |
| [MakeComponentWiseDeltaRotation](MakeComponentWiseDeltaRotation.md) | Makes a new `rotation` from the component wise subtraction of the Euler angle components in `RotationA` by the Euler ang |
| [Slerp](Slerp.md) | Used to perform spherical linear interpolation between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`) |
| [ToString](ToString.md) | Makes a `string` representation of `rotation` in axis/degrees format with a left-handed sign convention. `ToString(MakeR |
| [DegreesToRadians](DegreesToRadians.md) | Returns radians from `Degrees`. |
| [RadiansToDegrees](RadiansToDegrees.md) | Returns degrees from `Radians`. |
| [FromVector3](FromVector3.md) | Util function for converting a translation/position `vector3` from /UnrealEngine.com/Temporary/SpatialMath to a `vector3 |
| [FromScalarVector3](FromScalarVector3.md) | Util function for converting a scalar `vector3` from /UnrealEngine.com/Temporary/SpatialMath to a `vector3` from /Verse. |
| [FromRotation](FromRotation.md) | Util function for converting a `rotation` from /UnrealEngine.com/Temporary/SpatialMath to a `rotation` from /Verse.org/S |
| [FromTransform](FromTransform.md) | Util function for converting a `transform` from /UnrealEngine.com/Temporary/SpatialMath to a `transform` from /Verse.org |
| [TransformVector](TransformVector.md) | Makes a `vector3` by applying `InTransform` to `InVector`. |
| [TransformVectorNoScale](TransformVectorNoScale.md) | Makes a `vector3` by applying `InTransform` to `InVector` without applying `InTransform.Scale`. |
| [ReflectVector](ReflectVector.md) | Makes a `vector2` by inverting the `SurfaceNormal` component of `Direction`. Fails if `not SurfaceNormal.MakeUnitVector[ |
| [DotProduct](DotProduct.md) | Returns the dot product of `V1` and `V2`. |
| [DistanceSquared](DistanceSquared.md) | Returns the squared Euclidean distance between `V1` and `V2`. |
| [Lerp](Lerp.md) | Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expe |
| [prefix'-'](prefix_sub.md) | Makes a `vector2` by inverting the signs of `Operand`. |
| [operator'+'](operator_add.md) | Makes a `vector2` by component-wise addition of `Left` and `Right`. |
| [operator'-'](operator_sub.md) | Makes a `vector2` by component-wise subtraction of `Right` from `Left`. |
| [operator'*'](operator_mul.md) | Makes a `vector2` by component-wise multiplication of `Left` and `Right`. |
| [operator'/'](operator_div.md) | Makes a `vector2` by dividing the components of `Left` by `Right`. |
| [ToVector2](ToVector2.md) | Makes a `vector2` by converting the components of `V` to `float`s. |
| [IsAlmostEqual](IsAlmostEqual.md) | Succeeds when each component of `V1` and `V2` are within `AbsoluteTolerance` of each other. |
| [Equals](Equals.md) | Makes a `vector2i` that is component-wise equal to `V1` and `V2`. Fails if any component of `V1` does not equal the corr |
| [ToVector2i](ToVector2i.md) | Makes a `vector2i` by component-wise truncation of `V` to `ints`s. |
| [CrossProduct](CrossProduct.md) | Returns the cross product of `V1` and `V2`. |
| [DistanceXY](DistanceXY.md) | Returns the 2-D Euclidean distance between `V1` and `V2` by ignoring the difference in `Z`. |
| [DistanceSquaredXY](DistanceSquaredXY.md) | Returns the squared 2-D Euclidean distance between `V1` and `V2` by ignoring their difference in `Z`. |

## Declaration (excerpt of the conversion functions)
```verse
# Module import path: /UnrealEngine.com/Temporary/SpatialMath
@available {MinUploadedAtFNVersion := 3400}
FromVector3<public>(InVector3:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/Verse.org/SpatialMath:)vector3
@available {MinUploadedAtFNVersion := 3600}
FromScalarVector3<public>(InVector3:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/Verse.org/SpatialMath:)vector3
@available {MinUploadedAtFNVersion := 3400}
FromRotation<public>(InRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<reads>:(/Verse.org/SpatialMath:)rotation
@available {MinUploadedAtFNVersion := 3400}
FromTransform<public>(InTransform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<reads>:(/Verse.org/SpatialMath:)transform
@available {MinUploadedAtFNVersion := 3400}
FromVector3<public>(InVector3:(/Verse.org/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3
# ほか逆向き（Verse.org → UnrealEngine.com）の FromRotation / FromTransform / FromScalarVector3
```
- Two each with the same name but different directions (overloads). They are chosen by the argument types.
- In `/Verse.org/SpatialMath`, `vector3` is Left / Up / Forward and `/UnrealEngine.com/Temporary/SpatialMath` is X / Y / Z (UE's forward, right, up).

## Functions
| Function | Content |
|---|---|
| [FromVector3](FromVector3.md) | Converting position vectors (both directions) and pitfalls when calling |

## Which to use
- `creative_device.GetTransform()`, `fort_character.GetTransform()`, `TeleportTo` and others are types on the UnrealEngine.com side.
- Scene Graph (`entity.SetGlobalTransform`, `FindSweepHits` etc.) is a type on the Verse.org side.

## Coordinate system and units
- Axes: X = forward, Y = right, Z = up (UE engine coordinates, left-handed). `/Verse.org/SpatialMath` uses Left / Up / Forward (LUF). Both use cm for length.
- Angles: this differs by function. [MakeRotation](MakeRotation.md) uses radians (left-handed sign: a positive angle around +Z turns X → Y), [MakeRotationFromYawPitchRollDegrees](MakeRotationFromYawPitchRollDegrees.md) uses degrees, [AngularDistance](AngularDistance.md) returns radians, and [ToString](ToString.md) writes degrees.

## Conversions between the two SpatialMath modules
- There is no unit conversion. A Y / Left of 0.0 does not become -0.0. Partially verified (v43.12, in the editor).

## Correspondence with /Verse.org/SpatialMath
| This module | /Verse.org/SpatialMath | Difference |
|---|---|---|
| [CrossProduct](CrossProduct.md) | [CrossProductLeftHanded](../../Verse/SpatialMath/CrossProductLeftHanded.md) | After conversion, the LeftHanded one matches. The sign is opposite to /Verse.org's CrossProduct |
| [DistanceXY](DistanceXY.md) / [DistanceSquaredXY](DistanceSquaredXY.md) | [DistanceForwardLeft](../../Verse/SpatialMath/DistanceForwardLeft.md) / [DistanceSquaredForwardLeft](../../Verse/SpatialMath/DistanceSquaredForwardLeft.md) | Same name only |
| [AngularDistance](AngularDistance.md) | [AngularDistanceRadians](../../Verse/SpatialMath/AngularDistanceRadians.md) | Name only |
| [MakeRotation](MakeRotation.md) | [MakeRotationRadians](../../Verse/SpatialMath/MakeRotationRadians.md) | The sign convention is opposite (left-handed / right-handed). For a zero axis, this one gives Identity and /Verse.org gives NaN |
| [ReflectVector](ReflectVector.md) | [ReflectVector](../../Verse/SpatialMath/ReflectVector.md) | This one is `<decides>` (fails for a zero Direction or a near-zero normal); /Verse.org does not fail and returns NaN |
| [Slerp](Slerp.md) | [Slerp](../../Verse/SpatialMath/Slerp.md) | This one fails when Parameter is outside 0 to 1; /Verse.org does not fail |
| [MakeShortestRotationBetween](MakeShortestRotationBetween.md) | [MakeShortestRotationBetween](../../Verse/SpatialMath/MakeShortestRotationBetween.md) | This one also has a rotation version, `<transacts>`; /Verse.org has only the vector3 version, `<reads><converges>` |
| [MakeComponentWiseDeltaRotation](MakeComponentWiseDeltaRotation.md) | (not available as of v43.12) | |
| [TransformVector](TransformVector.md) | `InVector * InTransform` ([operator'*'](../../Verse/SpatialMath/operator_mul.md)) | The order scale → rotate → translate is the same |
| [ToString](ToString.md) | [ToString](../../Verse/SpatialMath/ToString.md) | The format differs (`{x=…,y=…,z=…}` and `{Forward = …, Left = …, Up = …}`) |
