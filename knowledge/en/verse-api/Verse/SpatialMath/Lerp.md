# SpatialMath.Lerp

> Summary: Finds a point between two positions by ratio. 0 is the start, 1 is the end and 0.5 is halfway.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SpatialMath`

## When to use it
Use it for the in-between position of a move that runs on time, such as "from here to there in 2 seconds". It does not suit moves defined by speed, or chasing something that keeps moving. For those, step along a direction at a speed (see the example in [vector3](../vector3/README.md)).

For `float` values use `Lerp` in `/Verse.org/Verse`, and for rotations use [Slerp](Slerp.md).

## How to use it
This lift goes to the upper floor and back. `EaseInOut` bends the ratio so that it starts and stops gently.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Verse }

two_floor_lift_component<public> := class<final_super>(component):

    # Height of the upper floor (cm)
    @editable
    FloorHeight:float = 400.0

    @editable
    TravelSeconds:float = 2.0

    @editable
    WaitSeconds:float = 1.0

    OnSimulate<override>()<suspends>:void =
        Bottom := Entity.GetLocalTransform().Translation
        Top := Bottom + vector3{Up := FloorHeight}
        loop:
            Travel(Bottom, Top)
            Sleep(WaitSeconds)
            Travel(Top, Bottom)
            Sleep(WaitSeconds)

    Travel(From:vector3, To:vector3)<suspends>:void =
        StartTime := GetSimulationElapsedTime()
        Duration := Max(TravelSeconds, 0.1)
        loop:
            Ratio := Clamp((GetSimulationElapsedTime() - StartTime) / Duration, 0.0, 1.0)
            Current := Entity.GetLocalTransform()
            NewTransform := transform:
                Translation := Lerp(From, To, EaseInOut(Ratio))
                Rotation := Current.Rotation
                Scale := Current.Scale
            Entity.SetLocalTransform(NewTransform)
            if (Ratio >= 1.0):
                break
            Sleep(0.0)

    # Keeps 0 and 1, slows down both ends
    EaseInOut(Ratio:float)<computes>:float =
        Ratio * Ratio * (3.0 - 2.0 * Ratio)
```

The elapsed time is measured again on every pass, so the lift arrives in about `TravelSeconds` even when frame lengths vary. Adding a fixed 0.02 each time would make the speed depend on the frame rate.

## Behavior and notes
- The ratio is not limited to 0 to 1. 1.5 is a point past the end and -0.5 a point before the start. A ratio computed from time can exceed 1 on the last pass, so use `Clamp`.
- Repeating `Lerp(Current, Goal, 0.1)` every frame slows down as it gets closer. Its speed depends on the frame interval, and it never matches the goal exactly.
- With a ratio of 1, the result is exactly the end position.
- If a fixed motion only repeats, [keyframed_movement_component](../keyframed_movement_component/README.md) fits better because it does not compute every frame in Verse.

## Declaration
```verse
# Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that all arguments are finite.
# Returns `From*(1 - Parameter) + To*Parameter`.
(/Verse.org/SpatialMath:)Lerp<public>(From:vector3, To:vector3, Parameter:float)<reads><predicts>:vector3 = external {}
```

## Related
- [Slerp](Slerp.md)
- [learn: easing](https://learn.gorosuke.net/en/verse-math/move/easing/)
- [Moving platform](../../../uefn/06_Samples/MovingPlatform.md)
