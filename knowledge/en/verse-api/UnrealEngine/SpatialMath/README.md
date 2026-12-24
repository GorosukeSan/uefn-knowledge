# SpatialMath (/UnrealEngine.com/Temporary)

> Summary: The older SpatialMath, with X, Y and Z axes. Today its main use is converting values from old APIs and stored data to the types in `/Verse.org/SpatialMath`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## When to use it
This module is marked as deprecated as of v44.00, and Epic has announced that using it will produce warnings from v45.00. Write new code with [/Verse.org/SpatialMath](../../Verse/SpatialMath/README.md) and limit this one to cases like these:

- Receiving a value from an API that returns the old types, such as `GetTransform()`
- Reading save data stored as the old `vector3`, or `@editable` values already placed in a level
- Reading old code before porting it

Functions that used to accept only the old types, such as `TeleportTo` and `SpawnProp`, gained versions for the `/Verse.org` types in v44.00. If you read device and character positions with `GetGlobalTransform()`, no conversion is needed.

## Differences between the two modules
Both have types named `vector3`, `rotation` and `transform`, but they are different types. You cannot assign or add them to each other.

| | `/UnrealEngine.com/Temporary` | `/Verse.org` |
| --- | --- | --- |
| Forward, sideways, up | `X`, `Y` (right is positive), `Z` | `Forward`, `Left` (left is positive), `Up` |
| Unit of length | cm | cm |
| +90 degrees around the up axis | Faces right | Faces left |
| Function that reads a position | `GetTransform()` | `GetGlobalTransform()` |

Turning around the up axis is also reversed. If you copy an angle from `MakeRotation` straight into `MakeRotationDegrees`, it turns the other way. `MakeRotationFromYawPitchRollDegrees` is positive to the right in both.

## How to use it
There are four conversion functions. Each works in both directions, chosen by the type you pass.

| What to convert | Function |
| --- | --- |
| Position or direction | [FromVector3](FromVector3.md) |
| Scale | `FromScalarVector3` |
| Orientation | `FromRotation` |
| Position, orientation and scale together | `FromTransform` |

Scale has its own function because `FromVector3` flips the sign of the sideways axis. Used on a scale, it would make the sideways scale negative and mirror the object.

This device keeps a destination that was placed with the old type and does its work with the new one. Values set in the level are not carried over when the type of an `@editable` field changes, so the value is converted when it is used.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Temporary }
using { /Verse.org/Simulation }

old_goal_device := class(creative_device):

    @editable
    GoButton:button_device = button_device{}

    # Kept as the old type so that placed values survive
    @editable
    GoalPosition:SpatialMath.vector3 = SpatialMath.vector3{Z := 100.0}

    OnBegin<override>()<suspends>:void =
        GoButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            Goal := SpatialMath.FromVector3(GoalPosition)
            Facing := Character.GetGlobalTransform().Rotation
            Moved := logic{Character.TeleportTo[Goal, Facing]}
            if (not Moved?):
                Print("Could not move the player")
```

The file has a `using` only for `/UnrealEngine.com/Temporary` and calls the functions with `SpatialMath.` in front. With a `using` for both SpatialMath modules, names such as `vector3` and `Lerp` become ambiguous and the code does not compile.

## Porting old code
Some functions only change their name. Others change sign or the way they fail.

| Old | New | What changes |
| --- | --- | --- |
| `DistanceXY` | `DistanceForwardLeft` | Name only |
| `AngularDistance` | `AngularDistanceRadians` | Name only |
| `CrossProduct` | `CrossProductLeftHanded` | The new `CrossProduct` points the other way |
| `MakeRotation` | `MakeRotationRadians` | Convert the axis with `FromVector3` and flip the sign of the angle. A zero-length axis gives `NaN` instead of no rotation |
| `RotateVector`, `TransformVector` | `V * Rotation`, `V * Transform` | Notation only |
| `A.RotateBy(B)` | `A * B` | Notation only |
| `V.MakeUnitVector[]` | `V.MakeUnitVector()` | Zero length gives `NaN` instead of failing |
| `ReflectVector[]` | `ReflectVector()` | A zero-length normal gives `NaN` instead of failing |
| `Slerp[]` | `Slerp()` | A ratio outside 0 to 1 overshoots instead of failing |

For the three functions that used `[]`, changing it to `()` compiles, but the branch for failure is gone. Add `IsAlmostZero[]` or `Clamp` yourself.

## Behavior and notes
- `ToVector2i[]` truncates toward 0: 1.6 becomes 1 and -1.6 becomes -1.
- `TransformVector` applies scale, rotation and translation in order. Use `TransformVectorNoScale` to leave out scale.
- `MakeComponentWiseDeltaRotation` builds a rotation from the difference of angle components. As of v44.10 the `/Verse.org` module has no equivalent.
- `vector2` and `vector2i` moved to `/UnrealEngine.com/Temporary/UI` in v44.00. The names here are aliases ([vector2](../vector2/README.md)).

## Declaration
Conversion functions:

```verse
# /UnrealEngine.com/Temporary/SpatialMath
@available {MinUploadedAtFNVersion := 3400}
# Util function for converting a translation/position `vector3` from /UnrealEngine.com/Temporary/SpatialMath to a `vector3` from /Verse.org/SpatialMath.
FromVector3<public>(InVector3:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/Verse.org/SpatialMath:)vector3 = external {}

@available {MinUploadedAtFNVersion := 3400}
# Util function for converting a translation/position `vector3` from /Verse.org/SpatialMath to a `vector3` from /UnrealEngine.com/Temporary/SpatialMath.
FromVector3<public>(InVector3:(/Verse.org/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

@available {MinUploadedAtFNVersion := 3600}
# Util function for converting a scalar `vector3` from /UnrealEngine.com/Temporary/SpatialMath to a `vector3` from /Verse.org/SpatialMath.
# Use this function when your vector indicates a magnitude on each axis but not a direction, such as when you convert a scale measurement rather than a translation or position.
FromScalarVector3<public>(InVector3:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/Verse.org/SpatialMath:)vector3 = external {}

@available {MinUploadedAtFNVersion := 3600}
# Util function for converting a scalar `vector3` from /Verse.org/SpatialMath to a `vector3` from /UnrealEngine.com/Temporary/SpatialMath.
# Use this function when your vector indicates a magnitude on each axis but not a direction, such as when you convert a scale measurement rather than a translation or position.
FromScalarVector3<public>(InVector3:(/Verse.org/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

@available {MinUploadedAtFNVersion := 3400}
# Util function for converting a `rotation` from /UnrealEngine.com/Temporary/SpatialMath to a `rotation` from /Verse.org/SpatialMath.
FromRotation<public>(InRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<reads>:(/Verse.org/SpatialMath:)rotation = external {}

@available {MinUploadedAtFNVersion := 3400}
# Util function for converting a `rotation` from /Verse.org/SpatialMath to a `rotation` from /UnrealEngine.com/Temporary/SpatialMath.
FromRotation<public>(InRotation:(/Verse.org/SpatialMath:)rotation)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation = external {}

@available {MinUploadedAtFNVersion := 3400}
# Util function for converting a `transform` from /UnrealEngine.com/Temporary/SpatialMath to a `transform` from /Verse.org/SpatialMath.
FromTransform<public>(InTransform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<reads>:(/Verse.org/SpatialMath:)transform = external {}

@available {MinUploadedAtFNVersion := 3400}
# Util function for converting a `transform` from /Verse.org/SpatialMath to a `transform` from /UnrealEngine.com/Temporary/SpatialMath.
FromTransform<public>(InTransform:(/Verse.org/SpatialMath:)transform)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)transform = external {}
```

Rotation functions:

```verse
# Makes the identity `rotation`.
(/UnrealEngine.com/Temporary/SpatialMath:)IdentityRotation<native><public>()<converges>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

@vm_no_effect_token
# Makes a `rotation` from `Axis` and `AngleRadians` using a left-handed sign convention (e.g. a positive rotation around +Z takes +X to +Y). If `Axis.IsAlmostZero[]`, make the identity rotation.
MakeRotation<native><public>(Axis:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, AngleRadians:float)<reads><converges>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

@vm_no_effect_token
# Makes a `rotation` by applying `YawRightDegrees`, `PitchUpDegrees`, and `RollClockwiseDegrees`, in that order:
# * first a *yaw* about the Z axis with a positive angle indicating a clockwise rotation when viewed from above,
# * then a *pitch* about the new Y axis with a positive angle indicating 'nose up',
# * followed by a *roll* about the new X axis axis with a positive angle indicating a clockwise rotation when viewed along +X.
# Note that these conventions differ from `MakeRotation` but match `ApplyYaw`, `ApplyPitch`, and `ApplyRoll`.
(/UnrealEngine.com/Temporary/SpatialMath:)MakeRotationFromYawPitchRollDegrees<native><public>(YawRightDegrees:float, PitchUpDegrees:float, RollClockwiseDegrees:float)<reads><converges>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

# Makes the smallest angular `rotation` from `InitialRotation` to `FinalRotation` such that:
# `InitialRotation.RotateBy(MakeShortestRotationBetween(InitialRotation, FinalRotation)) = FinalRotation` and
# `MakeShortestRotationBetween(InitialRotation, FinalRotation)?.GetAngle()` is as small as possible.
(/UnrealEngine.com/Temporary/SpatialMath:)MakeShortestRotationBetween<native><public>(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, FinalRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

# Makes the smallest angular `rotation` from `InitialVector` to `FinalVector` such that:
# `InitialVector.RotateBy(MakeShortestRotationBetween(InitialVector, Vector)) = FinalVector` and
# `MakeShortestRotationBetween(InitialVector, FinalVector)?.GetAngle()` is as small as possible.
(/UnrealEngine.com/Temporary/SpatialMath:)MakeShortestRotationBetween<native><public>(InitialVector:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, FinalVector:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

# Makes a new `rotation` from the component wise subtraction of the Euler angle components in `RotationA` by
# the Euler angle components in `RotationB` and ensures the returned value is normalized.
MakeComponentWiseDeltaRotation<native><public>(RotationA:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, RotationB:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

# Used to perform spherical linear interpolation between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that `0.0 <= Parameter <= 1.0`.
(/UnrealEngine.com/Temporary/SpatialMath:)Slerp<native><public>(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, FinalRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, Parameter:float)<transacts><decides>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

@vm_no_effect_token
# Returns the 'smallest angular distance' between `Rotation1` and `Rotation2` in radians.
AngularDistance<native><public>(Rotation1:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, Rotation2:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<reads>:float

# Returns radians from `Degrees`.
(/UnrealEngine.com/Temporary/SpatialMath:)DegreesToRadians<public>(Degrees:float)<reads>:float = external {}

# Returns degrees from `Radians`.
(/UnrealEngine.com/Temporary/SpatialMath:)RadiansToDegrees<public>(Radians:float)<reads>:float = external {}
```

Vector functions and operators:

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

# Returns the squared Euclidean distance between `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)DistanceSquared<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<reads>:float = external {}

# Returns the squared Euclidean distance between `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)DistanceSquared<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:float = external {}

# Returns the 2-D Euclidean distance between `V1` and `V2` by ignoring the difference in `Z`.
DistanceXY<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:float = external {}

# Returns the squared 2-D Euclidean distance between `V1` and `V2` by ignoring their difference in `Z`.
DistanceSquaredXY<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:float = external {}

# Returns the dot product of `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)DotProduct<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<reads>:float = external {}

# Returns the dot product of `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)DotProduct<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<computes>:int = external {}

# Returns the dot product of `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)DotProduct<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:float = external {}

# Returns the cross product of `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)CrossProduct<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a `vector2` by inverting the `SurfaceNormal` component of `Direction`.
# Fails if `not SurfaceNormal.MakeUnitVector[]`.
(/UnrealEngine.com/Temporary/SpatialMath:)ReflectVector<public>(Direction:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, SurfaceNormal:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<decides><reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector3` by inverting the `SurfaceNormal` component of `Direction`.
# Fails if `not SurfaceNormal.MakeUnitVector[]`.
(/UnrealEngine.com/Temporary/SpatialMath:)ReflectVector<public>(Direction:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, SurfaceNormal:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<decides><reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that all arguments are finite.
# Returns `From*(1 - Parameter) + To*Parameter`.
(/UnrealEngine.com/Temporary/SpatialMath:)Lerp<public>(From:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, To:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, Parameter:float)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that all arguments are finite.
# Returns `From*(1 - Parameter) + To*Parameter`.
(/UnrealEngine.com/Temporary/SpatialMath:)Lerp<public>(From:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, To:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Parameter:float)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Succeeds when each component of `V1` and `V2` are within `AbsoluteTolerance` of each other.
(/UnrealEngine.com/Temporary/SpatialMath:)IsAlmostEqual<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, AbsoluteTolerance:float)<computes><decides>:void = external {}

# Succeeds when each component of `V1` and `V2` are within `AbsoluteTolerance` of each other.
(/UnrealEngine.com/Temporary/SpatialMath:)IsAlmostEqual<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, AbsoluteTolerance:float)<computes><decides>:void = external {}

# Makes a `vector2i` that is component-wise equal to `V1` and `V2`.
# Fails if any component of `V1` does not equal the corresponding component of `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)Equals<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<computes><decides>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i = external {}

# Makes a `vector3` by applying `InTransform` to `InVector`.
TransformVector<public>(InTransform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, InVector:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a `vector3` by applying `InTransform` to `InVector` without applying `InTransform.Scale`.
TransformVectorNoScale<public>(InTransform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, InVector:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a `vector2` by converting the components of `V` to `float`s.
(/UnrealEngine.com/Temporary/SpatialMath:)ToVector2<public>(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector2i` by component-wise truncation of `V` to `ints`s.
(/UnrealEngine.com/Temporary/SpatialMath:)ToVector2i<public>(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<decides><reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i = external {}

# Makes a `string` representation of `rotation` in axis/degrees format with a left-handed sign convention.
# `ToString(MakeRotation(vector3{X:=1.0, Y:=0.0, Z:=0.0}, PiFloat/2.0))` produces the string: `"Axis: {x=1.000000,y=0.000000,z=0.000000} Angle: 90.000000"`.
(/UnrealEngine.com/Temporary/SpatialMath:)ToString<public>(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<reads>:string = external {}

# Makes a `string` representation of `V`.
(/UnrealEngine.com/Temporary/SpatialMath:)ToString<public>(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<reads>:string = external {}

# Makes a `string` representation of `V`.
(/UnrealEngine.com/Temporary/SpatialMath:)ToString<public>(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<computes>:string = external {}

# Makes a `string` representation of `V`.
(/UnrealEngine.com/Temporary/SpatialMath:)ToString<public>(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:string = external {}

# Makes a `vector2` by component-wise addition of `Left` and `Right`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'+'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, Right:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector2i` by component-wise addition of `Left` and `Right`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'+'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i, Right:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i = external {}

# Makes a `vector3` by component-wise addition of `L` and `R`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'+'<public>(L:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, R:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a `vector2` by component-wise subtraction of `Right` from `Left`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'-'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, Right:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector2i` by component-wise subtraction of `Right` from `Left`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'-'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i, Right:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i = external {}

# Makes a `vector3` by component-wise subtraction of `R` from `L`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'-'<public>(L:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, R:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a `vector2` by component-wise multiplication of `Left` and `Right`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, Right:float)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector2` by multiplying the components of `Right` by `Left`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(Left:float, Right:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector2i` by multiplying the components of `Left` by `Right`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i, Right:int)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i = external {}

# Makes a `vector2i` by multiplying the components of `Right` by `Left`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(Left:int, Right:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i = external {}

# Makes a `vector3` by component-wise multiplication of `L` and `R`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(L:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, R:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a `vector3` by multiplying the components of `L` by `R`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(L:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, R:float)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a `vector3` by multiplying the components of `R` by `L`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(L:float, R:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a `vector2` by dividing the components of `Left` by `Right`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'/'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, Right:float)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector2` by component-wise division of `Left` by `Right`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'/'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, Right:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector3` by dividing the components of `L` by `R`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'/'<public>(L:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, R:float)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a `vector3` by component-wise division of `L` by `R`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'/'<public>(L:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, R:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a `vector2` by inverting the signs of `Operand`.
(/UnrealEngine.com/Temporary/SpatialMath:)prefix'-'<public>(Operand:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector2i` by inverting the signs of `Operand`.
(/UnrealEngine.com/Temporary/SpatialMath:)prefix'-'<public>(Operand:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i = external {}

# Makes a `vector3` by inverting the signs of `Operand`.
(/UnrealEngine.com/Temporary/SpatialMath:)prefix'-'<public>(Operand:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

## Related
- [/Verse.org/SpatialMath](../../Verse/SpatialMath/README.md)
- [Converting and migrating between the two modules](../../../uefn/01_VerseLanguage/SpatialMathTypes.md)
- [learn: converting vector3](https://learn.gorosuke.net/en/verse-math/vector/convert-vector3/)
