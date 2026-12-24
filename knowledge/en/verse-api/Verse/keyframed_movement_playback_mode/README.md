# keyframed_movement_playback_mode

> Summary: The base class for whether a [keyframed_movement_component](../keyframed_movement_component/README.md) movement plays once or repeats.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## When to use it
Pass one of these three as the second argument of [SetKeyframes](../keyframed_movement_component/SetKeyframes.md). You cannot derive from this class to make a new mode.

| Playback | Value | Good for |
| --- | --- | --- |
| Stops after one run | [oneshot_keyframed_movement_playback_mode](../oneshot_keyframed_movement_playback_mode/README.md) | A door that opens, a lift that arrives and stays |
| Jumps back to the start and repeats | [loop_keyframed_movement_playback_mode](../loop_keyframed_movement_playback_mode/README.md) | Drifting clouds, boxes on a conveyor belt |
| Goes back and forth | [pingpong_keyframed_movement_playback_mode](../pingpong_keyframed_movement_playback_mode/README.md) | A platform that shuttles |

## Declaration
```verse
# Controls how the animation plays back.
keyframed_movement_playback_mode<native><public> := class<abstract><computes><epic_internal>:
```

## Related
- [SetKeyframes](../keyframed_movement_component/SetKeyframes.md)
