# loop_keyframed_movement_playback_mode

> Summary: The value that tells `keyframed_movement_component` to jump back to the start and repeat after reaching the end.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## When to use it
Use it for things that keep going the same way: boxes on a conveyor belt, clouds crossing the sky, or a patrol around a circuit. For a platform that goes and comes back, use [pingpong](../pingpong_keyframed_movement_playback_mode/README.md).

## How to use it
(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# Put this on the same entity as keyframed_movement_component
drifting_cloud_component<public> := class<final_super>(component):

    @editable
    DistanceCentimeters:float = 8000.0

    @editable
    CrossSeconds:float = 60.0

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mover := Entity.GetComponent[keyframed_movement_component]):
            Change := transform{Translation := vector3{Left := DistanceCentimeters}, Scale := vector3{}}
            # Constant speed, so the pace does not change at the seam
            Step := keyframed_movement_delta:
                Transform := Change
                Duration := CrossSeconds
                Easing := linear_easing_function{}
            Mover.SetKeyframes(array{Step}, loop_keyframed_movement_playback_mode{})
            Mover.Play()
```

## Behavior and notes
- Movement does not add up. At the end, the entity jumps back to the start. In v44.00, an entity that rises 100 cm in 0.4 seconds was at 50 cm after 0.6 seconds, not 150 cm.
- To hide the jump, start and end out of sight, or make a circuit whose changes add up to 0.
- It never ends, so do not wait for `FinishedEvent`. Use `Stop()` or `Pause()` to stop it.

## Declaration
```verse
# Play once and repeat indefinitely.
loop_keyframed_movement_playback_mode<native><public> := class<final><concrete><computes>(keyframed_movement_playback_mode):
```

## Related
- [SetKeyframes](../keyframed_movement_component/SetKeyframes.md)
- [oneshot_keyframed_movement_playback_mode](../oneshot_keyframed_movement_playback_mode/README.md)
