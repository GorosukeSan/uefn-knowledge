# animation_controller_state

> Summary: What a prop's animation is doing now. `GetState()` on [animation_controller](../animation_controller/README.md) returns it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices/CreativeAnimation`

## How to use it
This stops and restarts a moving platform with each pull of a lever.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices/CreativeAnimation }

TogglePlayback(Controller:animation_controller):void =
    if (Controller.GetState() = animation_controller_state.Playing):
        Controller.Pause()
    else:
        Controller.Play()
```

If a prop does not move, look at this first. `AnimationNotSet` means `SetAnimation` did not take effect, and `InvalidObject` means the prop cannot be animated.

## Behavior and notes
If `SetAnimation` is given a movement it cannot accept, the previous one is cleared too and the state becomes `AnimationNotSet`.

## Declaration
```verse
# `animation_controller` states.
animation_controller_state<native><public> := enum:
    # The target of the animation is not an animatable prop. This could be because:
    #  * It is not a `creative_prop` that can be animated.
    #  * It was disposed or otherwise destroyed.
    #  * It has the 'Register with Structural Grid' option set in UEFN.
    InvalidObject
    # No animation has been successfully set via `animation_controller.SetAnimation`, or that animation has been cleared by a failed call to `animation_controller.SetAnimation`.
    AnimationNotSet
    # Animation has either never started, finished, or was explicitly stopped.
    Stopped
    # Animation is playing.
    Playing
    # Animation is paused.
    Paused
```

## Values
| Value | Meaning |
| --- | --- |
| `InvalidObject` | The prop cannot be animated, or is gone |
| `AnimationNotSet` | No animation has been set |
| `Stopped` | Not started, finished or stopped |
| `Playing` | Playing |
| `Paused` | Paused |

## Related
- [animation_controller](../animation_controller/README.md)
