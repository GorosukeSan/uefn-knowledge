# SpatialMath (/Verse.org)

> Summary: Math for positions, directions and rotations: measuring distance, comparing directions, building rotations and interpolating between them.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SpatialMath`

## When to use it
Use it to move Scene Graph entities and to calculate with positions read from `GetGlobalTransform()`. The unit is centimeters, and the axes are forward (`Forward`), left (`Left`) and up (`Up`).

`/UnrealEngine.com/Temporary/SpatialMath` has the same name, but it is marked as deprecated as of v44.00. Write new code with this module. [The other SpatialMath](../../UnrealEngine/SpatialMath/README.md) covers the differences and the conversions.

## Pick by task
| Task | Use |
| --- | --- |
| Measure the distance between two points | `Distance(A, B)` |
| Measure distance and ignore height | `DistanceForwardLeft(A, B)` |
| Check whether something is in front | `DotProduct` (example below) |
| Check whether something is on the left or right | [CrossProduct](CrossProduct.md) |
| Face a target | [MakeShortestRotationBetween](MakeShortestRotationBetween.md) |
| Turn around a chosen axis | [MakeRotationDegrees](MakeRotationDegrees.md) |
| Set an orientation from left/right and up/down angles | [MakeRotationFromYawPitchRollDegrees](MakeRotationFromYawPitchRollDegrees.md) |
| Find a point between two positions | [Lerp](Lerp.md) |
| Find an orientation between two others | [Slerp](Slerp.md) |
| Find how many degrees apart two orientations are | `AngularDistanceDegrees(A, B)` |
| Rotate an offset or combine rotations | [operator'*'](operator_mul.md) |
| Find the direction after bouncing off a wall | `ReflectVector(Direction, Normal)` |

## How to use it
In this component, a guard entity finds players in front of it by checking distance and angle.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Verse }

guard_sight_component<public> := class<final_super>(component):

    # How far it can see (cm)
    @editable
    ViewDistance:float = 1500.0

    # How many degrees it can see to each side
    @editable
    ViewHalfDegrees:float = 60.0

    OnSimulate<override>()<suspends>:void =
        loop:
            Sleep(0.5)
            if (Playspace := Entity.GetPlayspaceForEntity[]):
                for (Player : Playspace.GetPlayers(), CanSee[Player]):
                    Print("Spotted a player")

    CanSee(Player:player)<transacts><decides>:void =
        Character := Player.GetFortCharacter[]
        Character.IsActive[]
        Eye := Entity.GetGlobalTransform()
        Offset := Character.GetGlobalTransform().Translation - Eye.Translation
        Offset.Length() <= ViewDistance
        not Offset.IsAlmostZero[1.0]
        Facing := DotProduct(Eye.Rotation.GetForwardAxis(), Offset.MakeUnitVector())
        Facing >= Cos(DegreesToRadians(ViewHalfDegrees))
```

For two directions of length 1, `DotProduct` is 1 when they match, 0 at a right angle and -1 when they are opposite. Comparing it with the `Cos` of an angle answers "within how many degrees of straight ahead". With `ViewHalfDegrees` at 60, the guard sees 60 degrees to each side, 120 in total.

The conditions start with distance, which is cheap and fails often. When the player is directly on top of the guard there is no direction to compare, so `IsAlmostZero` rules that out first.

## Behavior and notes
- Only the checking functions fail: `IsAlmostEqual[]`, `IsAlmostZero[]` and `IsFinite[]`. The others do not fail. Building a rotation from a zero-length axis, or reflecting off a zero-length normal, gives `NaN`. `MakeShortestRotationBetween` is the exception: for zero length it returns a rotation with no turn.
- `Distance` also has a form for rotations. It returns a value from 0 (same) to 1 (180 degrees apart), not an angle. Use `AngularDistanceDegrees` to think in degrees.
- `Distance` and `DotProduct` are `<reads>`, so you cannot call them from your own `<computes>` function.
- The end of the name tells degrees from radians. `Sin` and `Cos` take radians, so convert degrees with `DegreesToRadians`.
- `ReflectVector` flips only the part of the direction that is perpendicular to the surface. The normal may have any length and may point to either side.
- To look at a value in the log, use `ToString` or write `{Position}` inside a string. Rotations print as an axis and an angle in degrees, as in `{Axis = {Forward = …, Left = …, Up = …}, Angle = 90.000000}`. In v44.00 the order of the components and the spacing differed from the example in the declaration comment. Numbers are rounded to 6 decimals, so do not compare values through their strings.

## Declaration
Functions that have their own page are declared there.

```verse
@vm_no_effect_token
# Returns the distance between `Rotation1` and `Rotation2`. The result will be between:
# * `0.0`, representing equivalent rotations and
# * `1.0` representing rotations which are 180 degrees apart (i.e., the shortest rotation between them is 180 degrees around some axis).
Distance<native><public>(Rotation1:rotation, Rotation2:rotation)<reads><converges><predicts>:float

# Returns the Euclidean distance between `V1` and `V2`.
Distance<public>(V1:vector3, V2:vector3)<reads><predicts>:float = external {}

# Returns the squared Euclidean distance between `V1` and `V2`.
DistanceSquared<public>(V1:vector3, V2:vector3)<reads><predicts>:float = external {}

# Returns the 2-D Euclidean distance between `V1` and `V2` by ignoring the difference in `Up`.
DistanceForwardLeft<public>(V1:vector3, V2:vector3)<reads><predicts>:float = external {}

# Returns the squared 2-D Euclidean distance between `V1` and `V2` by ignoring their difference in `Up`.
DistanceSquaredForwardLeft<public>(V1:vector3, V2:vector3)<reads><predicts>:float = external {}

# Returns the dot product of `V1` and `V2`.
DotProduct<public>(V1:vector3, V2:vector3)<reads><predicts>:float = external {}

# Makes a `vector3` by inverting the `SurfaceNormal` component of `Direction`.
ReflectVector<public>(Direction:vector3, SurfaceNormal:vector3)<reads><predicts>:vector3 = external {}

# Succeeds when each component of `V1` and `V2` are within `AbsoluteTolerance` of each other.
(/Verse.org/SpatialMath:)IsAlmostEqual<public>(V1:vector3, V2:vector3, AbsoluteTolerance:float)<computes><decides><predicts>:void = external {}

@available {MinUploadedAtFNVersion := 3600}
# Degrees version of `AngularDistanceRadians`.
AngularDistanceDegrees<public>(Rotation1:rotation, Rotation2:rotation)<reads><predicts>:float = external {}

@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Returns the smallest angular distance between `Rotation1` and `Rotation2` in radians.
AngularDistanceRadians<native><public>(Rotation1:rotation, Rotation2:rotation)<reads><converges><predicts>:float

# Makes the identity `rotation`.
IdentityRotation<native><public>()<converges><predicts>:rotation

@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Makes a `rotation` from `Axis` and `Angle` in radians using a right-handed sign convention (e.g. a positive rotation around Up takes Forward to Left).
MakeRotationRadians<native><public>(Axis:vector3, Angle:float)<reads><converges><predicts>:rotation

@available {MinUploadedAtFNVersion := 3600}
# Makes a `rotation` by applying a pre-rotation of `YawAngle` followed by `PitchAngle` and then `RollAngle`, in that order:
# * *yaw* is right-handed rotation about the Down axis,
# * *pitch* is right-handed rotation about the Right axis,
# * *roll* is right-handed rotation about the Forward axis.
MakeRotationFromYawPitchRollRadians<public>(YawAngle:float, PitchAngle:float, RollAngle:float)<reads><predicts>:rotation = external {}

@available {MinUploadedAtFNVersion := 3600}
# Degrees version of `MakeRotationFromEulerRadians`
MakeRotationFromEulerDegrees<public>(LeftAxisAngle:float, UpAxisAngle:float, ForwardAxisAngle:float)<reads><predicts>:rotation = external {}

@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Makes a `rotation` by applying a post-rotation of `LeftAxisAngle` followed by `UpAxisAngle` and then `ForwardAxisAngle `in that order. Right-handed convention (e.g. a positive rotation around Up takes +Forward to Left).
MakeRotationFromEulerRadians<native><public>(LeftAxisAngle:float, UpAxisAngle:float, ForwardAxisAngle:float)<reads><converges><predicts>:rotation

# Returns the left-handed cross product of `V1` and `V2`.
CrossProductLeftHanded<public>(V1:vector3, V2:vector3)<reads><predicts>:vector3 = external {}

# Returns radians from `Degrees`.
DegreesToRadians<public>(Degrees:float)<reads><predicts>:float = external {}

# Returns degrees from `Radians`.
RadiansToDegrees<public>(Radians:float)<reads><predicts>:float = external {}

# Makes a `string` representation of `rotation` in axis/degrees format with a right-handed sign convention.
# `ToString(MakeRotationRadians(vector3{Left:=0.0, Up:=0.0, Forward:=1.0}, PiFloat/2.0))` produces the string: `"{Axis = {Left=0.000000, Up=0.000000, Forward=1.000000}, Angle = 90.000000}"`.
(/Verse.org/SpatialMath:)ToString<public>(Rotation:rotation)<reads>:string = external {}

# Makes a `string` representation of `InTransform` where the result is on the form.
# `"{Translation = {ToString(`InTransform.Translation`)}, Rotation = {ToString(`InTransform.Rotation`)}, Scale = {ToString(`InTransform.Scale`)}}".
(/Verse.org/SpatialMath:)ToString<public>(InTransform:transform)<reads>:string = external {}

# Makes a `string` representation of `V`.
(/Verse.org/SpatialMath:)ToString<public>(V:vector3)<reads><predicts>:string = external {}

# Makes a `vector3` by component-wise addition of `Left` and `Right`.
(/Verse.org/SpatialMath:)operator'+'<public>(Left:vector3, Right:vector3)<computes><predicts>:vector3 = external {}

# Makes a `vector3` by component-wise subtraction of `Right` from `Left`.
(/Verse.org/SpatialMath:)operator'-'<public>(Left:vector3, Right:vector3)<computes><predicts>:vector3 = external {}

# Makes a `vector3` by dividing the components of `Left` by `Right`.
(/Verse.org/SpatialMath:)operator'/'<public>(Left:vector3, Right:float)<computes><predicts>:vector3 = external {}

# Makes a `vector3` by component-wise division of `Left` by `Right`.
(/Verse.org/SpatialMath:)operator'/'<public>(Left:vector3, Right:vector3)<computes><predicts>:vector3 = external {}

# Makes a `vector3` by inverting the signs of `Operand`.
(/Verse.org/SpatialMath:)prefix'-'<public>(Operand:vector3)<computes><predicts>:vector3 = external {}
```

## Functions
### Distance and direction
| Function | Description |
| --- | --- |
| `Distance`, `DistanceSquared` | Distance between two points, and its square. |
| `DistanceForwardLeft`, `DistanceSquaredForwardLeft` | Distance ignoring the height difference, and its square. |
| `DotProduct` | Dot product. Tells how much two directions agree. |
| [CrossProduct](CrossProduct.md), `CrossProductLeftHanded` | Cross product. Returns a direction perpendicular to both. |
| `ReflectVector` | The direction after bouncing off a surface. |
| `IsAlmostEqual` | Succeeds if all three components differ by no more than the tolerance. |

### Building and comparing rotations
| Function | Description |
| --- | --- |
| `IdentityRotation` | A rotation that does not turn anything. |
| [MakeRotationDegrees](MakeRotationDegrees.md), `MakeRotationRadians` | From an axis and an angle. |
| [MakeRotationFromYawPitchRollDegrees](MakeRotationFromYawPitchRollDegrees.md), `MakeRotationFromYawPitchRollRadians` | From left/right, up/down and tilt angles. |
| `MakeRotationFromEulerDegrees`, `MakeRotationFromEulerRadians` | From angles around the left, up and forward axes, applied in that order. |
| [MakeShortestRotationBetween](MakeShortestRotationBetween.md) | The shortest rotation that turns one direction into another. |
| `AngularDistanceDegrees`, `AngularDistanceRadians` | How far apart two rotations are, the shorter way (0 to 180 degrees). |

### Interpolation, operators and conversion
| Function | Description |
| --- | --- |
| [Lerp](Lerp.md) | A point between two positions, by ratio. |
| [Slerp](Slerp.md) | A rotation between two rotations, by ratio. |
| [operator'*'](operator_mul.md) | Scales a length, rotates a direction or combines rotations. |
| `+`, `-`, `/`, prefix `-` | Component-wise math ([vector3](../vector3/README.md)). |
| `DegreesToRadians`, `RadiansToDegrees` | Convert between degrees and radians. The result is not limited to a range such as 0 to 360. |
| `ToString` | Turns a `vector3`, `rotation` or `transform` into a string. |

## Related
- [vector3](../vector3/README.md)
- [rotation](../rotation/README.md)
- [learn: dot product](https://learn.gorosuke.net/en/verse-math/vector/dot-product/)
