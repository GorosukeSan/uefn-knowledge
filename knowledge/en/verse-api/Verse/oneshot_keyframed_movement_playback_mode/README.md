# oneshot_keyframed_movement_playback_mode

> Summary: The value that tells `keyframed_movement_component` to move once and stop.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## When to use it
Use it for movements that end on arrival, such as an opening door or a lift going up a floor. Pass it with `{}` as the second argument of [SetKeyframes](../keyframed_movement_component/SetKeyframes.md).

## How to use it
```verse
Mover.SetKeyframes(array{Step}, oneshot_keyframed_movement_playback_mode{})
Mover.Play()
Mover.FinishedEvent.Await()
```

## Behavior and notes
- Of the three playback modes, only this one ends. Code that waits for `FinishedEvent` before going on needs this mode.
- The entity stays where it arrives. In v44.00 an entity moved up 100 cm was still 100 cm up afterward, and `IsPlaying[]` failed.

## Declaration
```verse
# Play once and stop.
oneshot_keyframed_movement_playback_mode<native><public> := class<final><concrete><computes>(keyframed_movement_playback_mode):
```

## Related
- [loop_keyframed_movement_playback_mode](../loop_keyframed_movement_playback_mode/README.md)
- [Move doors and platforms smoothly](../../../uefn/06_Samples/TweenMove.md)
