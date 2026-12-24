# SpatialMath.Slerp

> Summary: Finds a rotation between two rotations by ratio. Use it to turn smoothly instead of snapping.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SpatialMath`

## When to use it
A ratio of 0 gives the first orientation, 1 the second, and 0.5 the one halfway. It suits a door that opens over 1.5 seconds or a turret that slowly takes aim. For positions, use [Lerp](Lerp.md).

## How to use it
This turret can only turn so many degrees per second. It turns toward the target step by step and lines up exactly at the end.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Verse }

slow_turret_component<public> := class<final_super>(component):

    # Point to aim at (world, cm)
    @editable
    AimPoint:vector3 = vector3{}

    @editable
    DegreesPerSecond:float = 45.0

    OnSimulate<override>()<suspends>:void =
        var LastTime:float = GetSimulationElapsedTime()
        loop:
            Sleep(0.0)
            Now := GetSimulationElapsedTime()
            TurnToward(AimPoint, DegreesPerSecond * (Now - LastTime))
            set LastTime = Now

    TurnToward(Target:vector3, MaxDegrees:float):void =
        Current := Entity.GetGlobalTransform()
        Offset := Target - Current.Translation
        if (not Offset.IsAlmostZero[1.0]):
            Goal := MakeShortestRotationBetween(vector3{Forward := 1.0}, Offset)
            Remaining := AngularDistanceDegrees(Current.Rotation, Goal)
            NewRotation :=
                if (Remaining <= MaxDegrees):
                    Goal
                else:
                    Slerp(Current.Rotation, Goal, MaxDegrees / Remaining)
            NewTransform := transform:
                Translation := Current.Translation
                Rotation := NewRotation
                Scale := Current.Scale
            Entity.SetGlobalTransform(NewTransform)
```

`AngularDistanceDegrees` gives the remaining angle, and the ratio is "degrees allowed this time divided by degrees left". The turret therefore turns at the same speed near or far. When the start and end times are fixed, passing the elapsed fraction is enough (see the door in [rotation](../rotation/README.md)).

## Behavior and notes
- It always takes the short way. If you pass an end orientation 270 degrees away, it turns 90 degrees the other way. For the long way, increase an angle in your own `float` and build each rotation with `MakeRotationDegrees`.
- The ratio is meant to be 0 to 1, but values outside are not corrected, and a value above 1 overshoots. A ratio computed from time can go over, so pass it through `Clamp(Ratio, 0.0, 1.0)`.
- For two orientations exactly 180 degrees apart, you cannot choose which way it turns.
- `Slerp[]` in `/UnrealEngine.com/Temporary/SpatialMath` fails when the ratio is outside 0 to 1. This one does not, so add `Clamp` when you port code.

## Declaration
```verse
@vm_no_effect_token
# Used to perform spherical linear interpolation between `From` (when `Ratio = 0.0`) and `To` (when `Ratio = 1.0`). Expects `0.0 <= Ratio <= 1.0`.
Slerp<native><public>(InitialRotation:rotation, FinalRotation:rotation, Ratio:float)<reads><converges><predicts>:rotation
```

## Related
- [Lerp](Lerp.md)
- [MakeShortestRotationBetween](MakeShortestRotationBetween.md)
