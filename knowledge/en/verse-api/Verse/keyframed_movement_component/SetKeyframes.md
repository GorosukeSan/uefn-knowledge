# keyframed_movement_component.SetKeyframes

> Summary: Sets the path as an array of steps. Each step states how much to change from the previous pose and how many seconds to take.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph/KeyframedMovement`

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

# Slides sideways and pauses, then goes back and repeats
sliding_door_component<public> := class<final_super>(component):
    @editable
    SlideCentimeters:float = 200.0

    OnSimulate<override>()<suspends>:void =
        if (Mover := Entity.GetComponent[keyframed_movement_component]):
            Steps := array:
                MakeStep(vector3{Left := SlideCentimeters}, 1.0)
                MakeStep(vector3{}, 2.0)
            Mover.SetKeyframes(Steps, pingpong_keyframed_movement_playback_mode{})
            Mover.Play()

    MakeStep(Move:vector3, Seconds:float):keyframed_movement_delta =
        Delta := transform:
            Translation := Move
            Scale := vector3{}
        keyframed_movement_delta:
            Transform := Delta
            Duration := Seconds
            Easing := ease_in_out_cubic_bezier_easing_function{}
```

Because you write differences rather than world coordinates, the same code works wherever the entity is placed. The reference is the pose at the time `SetKeyframes` is called. A step without movement makes it stand still for that many seconds.

The second argument selects how it repeats.

| Pass | Movement |
| --- | --- |
| `oneshot_keyframed_movement_playback_mode{}` | Moves once and stops |
| `loop_keyframed_movement_playback_mode{}` | Starts from the beginning when it reaches the end |
| `pingpong_keyframed_movement_playback_mode{}` | Goes back along the path when it reaches the end |

## Behavior and notes
**Always write `Scale := vector3{}` in the `transform`.** Scale is also treated as an amount to add. If you leave `Scale` out, as in `transform{Translation := …}`, the default of `transform`, which is 1, is added. Played once in v44.00, an object of scale 1 became scale 2. If you leave out the whole `Transform` field, the amount is 0.

Calling it does not start the movement; call `Play()` afterwards. If the entity is already moving, the current movement stops.

Passing an empty array does not clear the previous path (v44.00). To stop, call `Stop()`.

For a loop that returns to where it began, make the differences add up to 0. Otherwise the position jumps when it starts over.

## Declaration
```verse
# Stop any ongoing animation, sets the animation path and rebases it relative to the actor's current transform. Does not start playing until you call Play().
SetKeyframes<native><public>(RelativeKeyframes:[]keyframed_movement_delta, PlaybackMode:keyframed_movement_playback_mode):void
```

## Related
- [Platform that goes back and forth](../../../uefn/06_Samples/MovingPlatform.md)
