# vector3

> Summary: Three numbers, forward (`Forward`), left (`Left`) and up (`Up`), that express a position or an offset ("how far in which direction").
> Applies to: UEFN v44.10 | Module: `/Verse.org/SpatialMath`

## Axes and units
As a position or distance, the unit is centimeters. `vector3{Forward := 300.0}` means 3 m forward, and components you leave out are 0. Right is negative Left, and down is negative Up.

| Component in `/Verse.org` | X, Y, Z in the editor and older APIs |
| --- | --- |
| `Forward` | X |
| `Left` | Y with the sign flipped |
| `Up` | Z |

`Left` is the one that goes wrong when you copy X, Y, Z values. Y is positive to the right, so (1, 2, 3) becomes `Forward` 1, `Left` -2, `Up` 3. Copied without flipping the sign, the object appears mirrored left to right. A size multiplier (`Scale`) has no direction, so copy Y into `Left` as it is.

## How to use it
### Move to a goal at a fixed speed
This example combines subtracting positions, measuring a length and extracting a direction.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# For an entity that enters the scene once. If you remove it and add it back, it moves the same distance again
slide_to_goal_component<public> := class<final_super>(component):

    # Destination, relative to the current position (cm)
    @editable
    GoalOffset:vector3 = vector3{Forward := 500.0, Up := 100.0}

    # Distance covered per second (cm)
    @editable
    Speed:float = 200.0

    OnSimulate<override>()<suspends>:void =
        Goal := Entity.GetGlobalTransform().Translation + GoalOffset
        var LastTime:float = GetSimulationElapsedTime()
        loop:
            Sleep(0.0)
            Now := GetSimulationElapsedTime()
            StepLength := Speed * (Now - LastTime)
            set LastTime = Now
            Arrived := StepToward(Goal, StepLength)
            if (Arrived?):
                break
        Print("Arrived")

    # Takes one step. Returns true on arrival
    StepToward(Goal:vector3, StepLength:float):logic =
        Current := Entity.GetGlobalTransform()
        Offset := Goal - Current.Translation
        Arrived := logic{Offset.Length() <= StepLength}
        NewPosition :=
            if (Arrived?):
                Goal
            else:
                Current.Translation + Offset.MakeUnitVector() * StepLength
        NewTransform := transform:
            Translation := NewPosition
            Rotation := Current.Rotation
            Scale := Current.Scale
        Entity.SetGlobalTransform(NewTransform)
        Arrived
```

`Goal - Current.Translation` is "destination minus current position", the offset to the goal. The other way round moves away from it. `MakeUnitVector()` makes the offset length 1, and multiplying by the step length gives the same speed at any distance.

When less than one step remains, the code places the entity on the goal and stops. This prevents overshooting back and forth, and it also keeps a zero-length offset from reaching `MakeUnitVector()` ([MakeUnitVector](MakeUnitVector.md)).

### Check whether something is in range
Measure two points with [Distance](../SpatialMath/README.md). When a jump should not put a player out of range, use `DistanceForwardLeft`, which ignores height. If you already have the offset, `Length()` and `LengthForwardLeft()` do the same job.

When comparing against many targets, compare squares, as in `Offset.LengthSquared() <= Radius * Radius`, to skip the square root.

### Check whether two positions match
`=` succeeds only when every digit is equal. For computed positions, pass a tolerance: `IsAlmostEqual[A, B, 0.01]`. To compare with zero, use `V.IsAlmostZero[0.01]`. Both look at each component separately, so a diagonal offset slightly longer than the tolerance still passes.

## Behavior and notes
- Write `V * 2.0`. There is no form that multiplies by an integer (`V * 2`).
- `V * W` and `V / W` work component by component. Use `DotProduct` and `CrossProduct` for the dot and cross product.
- Dividing by zero does not fail. The components become `Inf` or `NaN`. `NaN` equals itself under `=`, so `=` cannot find it. `V.IsFinite[]` returns `V` when all three components are ordinary numbers and fails otherwise.
- It can be stored in save data. `transform` and `rotation` cannot, so use this type to save a position.
- The `vector3` in `/UnrealEngine.com/Temporary/SpatialMath` is a different type. You cannot assign or add the two directly ([the two SpatialMath modules](../../UnrealEngine/SpatialMath/README.md)).

## Declaration
```verse
@import_as("/*.FVVector3")
# 3-dimensional vector with `float` components.
vector3<native><public> := struct<concrete><computes><persistable><uht_comparable><predicts>:
    @editable
    # The Left (was -Y) component of this vector.
    Left<native><predicts><public>:float = external {}

    @editable
    # The Up (was Z) component of this vector.
    Up<native><predicts><public>:float = external {}

    @editable
    # The Forward (was X) component of this vector.
    Forward<native><predicts><public>:float = external {}
```

Extension functions:

```verse
# Makes a unit length `vector3` pointing in the same direction of `V`.
(V:vector3).MakeUnitVector<public>()<reads><predicts>:vector3 = external {}

# Returns the length of `V`.
(V:vector3).Length<public>()<reads><predicts>:float = external {}

# Returns the squared length of `V`.
(V:vector3).LengthSquared<public>()<computes><predicts>:float = external {}

# Returns the length of `V` as if `V.Up = 0.0`.
(V:vector3).LengthForwardLeft<public>()<reads><predicts>:float = external {}

# Returns the squared length of `V` as if `V.Up = 0.0`.
(V:vector3).LengthSquaredForwardLeft<public>()<reads><predicts>:float = external {}

# Returns `V` if all components are finite.
# Fails if any of the components are not finite.
(V:vector3).(/Verse.org/SpatialMath:)IsFinite<public>()<computes><decides><predicts>:vector3 = external {}

# Succeeds when each component of `V` is within `AbsoluteTolerance` of `0.0`.
(V:vector3).(/Verse.org/SpatialMath:)IsAlmostZero<public>(AbsoluteTolerance:float)<computes><decides><predicts>:void = external {}
```

## Functions and operators
| Code | Result |
| --- | --- |
| `A + B`, `A - B`, `-A` | Component-wise sum, difference, sign flip |
| `V * 2.0`, `2.0 * V`, `V / 2.0` | Changes the length |
| `V * Rotation` | Rotates the direction ([operator'*'](../SpatialMath/operator_mul.md)) |
| `V * Transform` | Applies scale, rotation and translation in order |
| [`V.MakeUnitVector()`](MakeUnitVector.md) | Same direction, length 1 |
| `V.Length()`, `V.LengthSquared()` | Length, squared length |
| `V.LengthForwardLeft()`, `V.LengthSquaredForwardLeft()` | Length ignoring height, and its square |
| `V.IsFinite[]` | Returns `V` if it has no `NaN` or `Inf`. Fails otherwise |
| `V.IsAlmostZero[Tolerance]` | Succeeds if all three components are within `Tolerance` of 0 |

## Related
- [SpatialMath (distance, dot product, interpolation)](../SpatialMath/README.md)
- [learn: distance and direction with vector3](https://learn.gorosuke.net/en/verse-math/vector/vector3/)
- [Chase the nearest player](../../../uefn/06_Samples/ChasePlayer.md)
