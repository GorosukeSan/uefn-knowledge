# play_animation_result

> Summary: How an animation ended: played through, or cut off.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Animation/PlayAnimation`

## How to use it
`PlayAndAwait` on [play_animation_controller](../play_animation_controller/README.md) and `Await` on [play_animation_instance](../play_animation_instance/README.md) return it. This casts a spell only if the chant finishes.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Animation/PlayAnimation }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

ChantThenCast(Controller:play_animation_controller, Chant:animation_sequence)<suspends>:void =
    case (Controller.PlayAndAwait(Chant)):
        play_animation_result.Completed =>
            Print("Cast the spell")
        play_animation_result.Interrupted =>
            Print("The chant was interrupted")
        play_animation_result.Error =>
            Print("Could not play")
```

## Declaration
```verse
# Result of a PlayAndAwait request.
play_animation_result<native><public> := enum:
    # The animation completed successfully.
    Completed
    # The animation was interrupted whilst playing.
    Interrupted
    # The animation encountered an error during initialization or whilst playing.
    Error
```

## Values
| Value | Meaning |
| --- | --- |
| `Completed` | Played to the end |
| `Interrupted` | Interrupted while playing |
| `Error` | An error at the start or while playing |

## Related
- [play_animation_controller](../play_animation_controller/README.md)
- [play_animation_state](../play_animation_state/README.md)
