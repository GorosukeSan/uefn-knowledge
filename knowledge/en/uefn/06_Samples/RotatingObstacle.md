# Make an obstacle that keeps spinning

> Summary: A sample for when you want a bar or board on a course to spin at a constant speed. No per-frame updates to write.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background

You want a spinning hazard on a course without updating its rotation every frame.

## Solution

### Sample
(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Verse }

# Keeps spinning this entity around the vertical axis
rotating_obstacle_component<public> := class<final_super>(component):
    # Seconds for one full turn
    @editable
    SecondsPerTurn<public>:float = 4.0

    # Turn on to spin the other way
    @editable
    Reverse<public>:logic = false

    # How many keyframes one turn is split into (3 or more)
    StepsPerTurn:int = 3
    MinSecondsPerTurn:float = 0.3

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mover := Entity.GetComponent[keyframed_movement_component]):
            Mover.SetKeyframes(MakeTurn(), loop_keyframed_movement_playback_mode{})
            Mover.Play()
        else:
            Print("rotating_obstacle: keyframed_movement_component is missing")

    OnEndSimulation<override>():void =
        if (Mover := Entity.GetComponent[keyframed_movement_component]):
            Mover.Stop()
        (super:)OnEndSimulation()

    # The keyframes for one turn
    MakeTurn():[]keyframed_movement_delta =
        DegreesPerStep := 360.0 / (StepsPerTurn * 1.0)
        Angle := if (Reverse?) then -DegreesPerStep else DegreesPerStep
        StepSeconds := Max(SecondsPerTurn, MinSecondsPerTurn) / (StepsPerTurn * 1.0)
        for (Step := 1..StepsPerTurn):
            keyframed_movement_delta:
                Transform := transform:
                    Rotation := MakeRotationDegrees(vector3{Up := 1.0}, Angle)
                    Scale := vector3{}
                Duration := StepSeconds
                Easing := linear_easing_function{}
```


### How it flows
1. At the start, `MakeTurn` builds the keyframes for one turn.
2. They are handed to the `keyframed_movement_component` on the same entity, which plays them in a loop.
3. At the end, `Stop` is called.

This component runs only twice, at the start and at the end. The engine's component does the continuous spinning; this one only describes how to spin.

### Explanation
#### Hand over a plan instead of rotating every frame
```verse
# fragment
            Mover.SetKeyframes(MakeTurn(), loop_keyframed_movement_playback_mode{})
            Mover.Play()
```
Adding an angle with `SetGlobalTransform` every frame means owning the loop, the accumulated angle and the stopping logic yourself. Keyframes are passed once, and no `OnSimulate` is needed. `SetKeyframes` only loads the path, so `Play` follows ([keyframed_movement_component](../../verse-api/Verse/keyframed_movement_component/README.md)).

#### Split a turn into three or more parts
```verse
# fragment
        DegreesPerStep := 360.0 / (StepsPerTurn * 1.0)
```
A rotation is given as an orientation. One 360-degree keyframe asks for the orientation you already have, and two of 180 degrees arrive at the same orientation either way, so they do not say which way to turn. Three of 120 degrees should have one shortest direction (not checked in UEFN), and they end where they began, so the loop seam matches.

Both the angle and the duration come from `StepsPerTurn`. With separate constants, changing one would leave a turn that is no longer 360 degrees. `* 1.0` brings the `int` into float arithmetic.

#### Write a scale of zero, not one
```verse
# fragment
                    Scale := vector3{}
```
A keyframe transform is a delta from the previous pose, and scale is added. Leaving `Scale` out gives the `transform` default of 1, which asks for the entity to grow on every segment. To keep the size, write the zero `vector3{}` (item 6 of [SceneGraphApiConstraints](../02_SceneGraphDesign/SceneGraphApiConstraints.md)).

#### Build identical keyframes from the value of `for`
```verse
# fragment
        for (Step := 1..StepsPerTurn):
            keyframed_movement_delta:
```
`for` is an expression that returns the array of its body values. As the last expression of the function it produces the `[]keyframed_movement_delta` directly, with no `var` array to append to. `1..StepsPerTurn` includes both ends, so the count is exactly `StepsPerTurn` ([for](../../verse-language/for.md)).

#### Survive a zero in the settings
```verse
# fragment
        StepSeconds := Max(SecondsPerTurn, MinSecondsPerTurn) / (StepsPerTurn * 1.0)
```
Anyone placing the component can type any value. Zero or negative seconds make no sense as a duration, so `Max` sets a floor. Direction is chosen with `Reverse`, not with a negative duration, so the floor never affects it.

#### Report a missing component instead of staying silent
```verse
# fragment
        if (Mover := Entity.GetComponent[keyframed_movement_component]):
            Mover.SetKeyframes(MakeTurn(), loop_keyframed_movement_playback_mode{})
            Mover.Play()
        else:
            Print("rotating_obstacle: keyframed_movement_component is missing")
```
Forgetting the component raises no error; the bar simply does not move. The `else` log at the start names the cause. The `if` on the way out has no `else` because with nothing to stop there is nothing to do.

`OnEndSimulation` calls `Stop` because another component does the playing. Removing only this component still tells the spin to stop.

### How to place it
1. Add `keyframed_movement_component` to the entity you want to spin (a bar mesh, for example).
2. Add `rotating_obstacle_component` to the same entity.
3. Set `SecondsPerTurn`, and turn on `Reverse` for the other direction.
4. The axis is the entity origin. To orbit something away from the origin, put a parent entity at the pivot, the mesh in a child, and both components on the parent.

### Variations

#### Stop it for a moment

```verse
# fragment
# Call from a <suspends> routine in the same component
Freeze<public>(Seconds:float)<suspends>:void =
    if (Mover := Entity.GetComponent[keyframed_movement_component]):
        Mover.Pause()
        Sleep(Seconds)
        Mover.Play()
```

Pause stops and Play resumes from the same point. Stop rewinds the playback position, so it cannot resume midway. In a v44.00 session, Stop left the entity in the pose where it stopped ([Stop](../../verse-api/Verse/keyframed_movement_component/Stop.md)).

#### Swing like a pendulum

```verse
# fragment
Swing<public>():void =
    if (Mover := Entity.GetComponent[keyframed_movement_component]):
        Half := keyframed_movement_delta:
            Transform := transform:
                Rotation := MakeRotationDegrees(vector3{Up := 1.0}, 90.0)
                Scale := vector3{}
            Duration := 1.5
            Easing := ease_in_out_cubic_bezier_easing_function{}
        Mover.SetKeyframes(array{Half}, pingpong_keyframed_movement_playback_mode{})
        Mover.Play()
```

One keyframe played with `pingpong_keyframed_movement_playback_mode` goes back and forth. `ease_in_out` slows it at the ends.

## Anti-patterns

This sample does not detect hits. On v43.10 / v44.00 our record says entities moved by keyframes raise no collision events, so touch components cannot detect them ([PerceptionApi](../02_SceneGraphDesign/PerceptionApi.md)).

Whether the spinning mesh pushes players is not verified. The prop mover device is another candidate ([PropMotionPresentation](../03_UI_Presentation/PropMotionPresentation.md), item 4; also unverified).

Checked: the sample and the variation fragments (merged into the sample) pass the type check on v44.10. Not verified: how the rotation looks in UEFN, the smoothness of the loop seam, and contact with players.

## Related
- [keyframed_movement_component](../../verse-api/Verse/keyframed_movement_component/README.md)
- [PropMotionPresentation](../03_UI_Presentation/PropMotionPresentation.md)
- [SceneGraphApiConstraints](../02_SceneGraphDesign/SceneGraphApiConstraints.md)
- [MovingPlatform](MovingPlatform.md)
