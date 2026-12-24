# animation_mode

> Summary: Whether a prop's movement plays once, goes back and forth or repeats.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices/CreativeAnimation`

## How to use it
Pass it as `?Mode` to `SetAnimation` on [animation_controller](../animation_controller/README.md). This moves a platform back and forth between two points.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Verse.org/SpatialMath }

Shuttle(Platform:creative_prop, Travel:vector3, Seconds:float):void =
    Go := keyframe_delta:
        DeltaTransform := transform{Translation := Travel}
        Time := Seconds
        Interpolation := InterpolationTypes.EaseInOut
    if (Controller := Platform.GetAnimationController[]):
        Controller.SetAnimation(array{Go}, ?Mode := animation_mode.PingPong)
        Controller.Play()
```

You write only the way out; the way back plays it in reverse.

## Behavior and notes
`Loop` only works when the movement ends exactly where it began. Include the way back so that all moves and rotations add up to zero. For something that keeps spinning, split a full turn into three steps of 120 degrees.

## Declaration
```verse
# Animation play modes.
animation_mode<native><public> := enum:
    # Stop after playing the animation once.
    OneShot
    # Reverse direction after reaching the final `keyframe_delta`, then play the animation in reverse.
    PingPong
    # Play the animation in a loop. This requires the animation ends exactly where it began.
    Loop
```

## Values
| Value | Meaning |
| --- | --- |
| `OneShot` | Plays once and stops |
| `PingPong` | Goes to the end, comes back in reverse, and repeats |
| `Loop` | Repeats from the start. It must end where it began |

## Related
- [animation_controller](../animation_controller/README.md)
- [keyframe_delta](../keyframe_delta/README.md)
