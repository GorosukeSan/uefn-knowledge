# pingpong_keyframed_movement_playback_mode

> Summary: Makes a `keyframed_movement_component` movement go out and back, over and over.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## When to use it
Use it for a platform between two places or an item that bobs up and down. You do not write the way back. To keep moving in one direction, use [loop_keyframed_movement_playback_mode](../loop_keyframed_movement_playback_mode/README.md).

## How to use it
(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# Put this on the same entity as keyframed_movement_component
shuttle_platform_component<public> := class<final_super>(component):
    @editable
    DistanceCentimeters:float = 600.0

    @editable
    OneWaySeconds:float = 3.0

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mover := Entity.GetComponent[keyframed_movement_component]):
            # Only the way out. The way back is the reverse
            Change := transform{Translation := vector3{Left := DistanceCentimeters}, Scale := vector3{}}
            Step := keyframed_movement_delta:
                Transform := Change
                Duration := OneWaySeconds
                Easing := ease_in_out_cubic_bezier_easing_function{}
            Mover.SetKeyframes(array{Step}, pingpong_keyframed_movement_playback_mode{})
            Mover.Play()
```

## Behavior and notes
- `Duration` is the time for one way. In v44.00, with a rise of 100 cm in 0.4 seconds, the height after 0.9 seconds was about 25 cm, partway through the second trip out.
- It does not wait at either end. To give people time to get on and off, move one way at a time with [oneshot_keyframed_movement_playback_mode](../oneshot_keyframed_movement_playback_mode/README.md) and put a `Sleep` in between.
- It never finishes, so call `Stop()` or `Pause()` to end it.

## Declaration
```verse
# Play continuously reversing direction at each end.
pingpong_keyframed_movement_playback_mode<native><public> := class<final><concrete><computes>(keyframed_movement_playback_mode):
```

## Related
- [SetKeyframes](../keyframed_movement_component/SetKeyframes.md)
- [Moving doors and platforms smoothly](../../../uefn/06_Samples/TweenMove.md)
