# play_animation_layer

> Summary: Which part of the body an animation plays on: the whole body or only the upper half.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Animation/PlayAnimation`

## How to use it
Pass it as `?Layer` to `Play` on [play_animation_controller](../play_animation_controller/README.md). This lets a character wave while walking.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Animation/PlayAnimation }
using { /Verse.org/Assets }

WaveWhileWalking(Controller:play_animation_controller, Wave:animation_sequence):play_animation_instance =
    Controller.Play(Wave, ?Layer := play_animation_layer.UpperBody)
```

## Behavior and notes
`UpperBody` applies while the character is moving. When it stands still and turns, the two halves can look out of line, so choose `FullBody` for standing scenes.

## Declaration
```verse
# The body layer an animation plays on.
play_animation_layer<native><public> := enum<open>:
    # The whole skeleton is driven by the animation.
    FullBody
    # The animation plays on the upper body when the character is in motion.
    UpperBody
```

## Values
| Value | Meaning |
| --- | --- |
| `FullBody` | The whole body |
| `UpperBody` | Only the upper body while the character is moving |

## Related
- [play_animation_controller](../play_animation_controller/README.md)
