# play_animation_state

> Summary: Where an animation is right now. `GetState()` on [play_animation_instance](../play_animation_instance/README.md) returns it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Animation/PlayAnimation`

## How to use it
If you only need to know whether it is playing, `IsPlaying[]` is shorter. Use this when the exact stage matters. This checks for an error right after starting.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Animation/PlayAnimation }
using { /Verse.org/Assets }

# Succeeds when an error keeps it from playing
IsBroken(Instance:play_animation_instance)<transacts><decides>:void =
    Instance.GetState() = play_animation_state.Error
```

## Behavior and notes
Right after starting, it can return `Interrupted` even though the animation plays normally. At that point, check only for `Error`.

## Declaration
```verse
# The potential states of a play animation instance.
play_animation_state<native><public> := enum:
    # The animation is blending in.
    BlendingIn
    # The animation has blended in, is playing, and has not begun blending out.
    Playing
    # The animation is playing and is blending out.
    BlendingOut
    # The animation completed successfully.
    Completed
    # The animation was stopped internally.
    Stopped
    # The animation was interrupted externally.
    Interrupted
    # An error occurred at creation or during playback.
    Error
```

## Values
| Value | Meaning |
| --- | --- |
| `BlendingIn` | Blending in from the current pose |
| `Playing` | Playing |
| `BlendingOut` | Blending back out |
| `Completed` | Played to the end |
| `Stopped` | Stopped |
| `Interrupted` | Interrupted from outside |
| `Error` | An error at creation or during playback |

## Related
- [play_animation_instance](../play_animation_instance/README.md)
- [play_animation_result](../play_animation_result/README.md)
