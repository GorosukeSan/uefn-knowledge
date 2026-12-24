# play_animation_controller

> Summary: Plays an animation of your choice on a player's or NPC's character: a pose, a greeting, a ritual.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Animation/PlayAnimation`

## How to use it
Get it from a character with `GetPlayAnimationController[]`. This plays a greeting to the end before the code moves on.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Animation/PlayAnimation }
using { /Fortnite.com/Characters }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

# true only when it played to the end
PlayGreeting(Npc:agent, Greeting:animation_sequence)<suspends>:logic =
    if (Controller := Npc.GetFortCharacter[].GetPlayAnimationController[]):
        Result := Controller.PlayAndAwait(Greeting)
        if (Result = play_animation_result.Completed):
            true
        else:
            false
    else:
        false
```

Use `PlayAndAwait` to wait for the end, or `Play` to do something else meanwhile. `Play` returns a [play_animation_instance](../play_animation_instance/README.md) that lets you stop it or wait later.

## Behavior and notes
### Options
`Play` and `PlayAndAwait` take the same options, and you can leave any of them out.

| Name | Meaning |
| --- | --- |
| `?Layer` | Whole body or upper body only ([play_animation_layer](../play_animation_layer/README.md)) |
| `?PlayRate` | Playback speed multiplier |
| `?PlayCount` | How many times to repeat |
| `?StartPositionSeconds` | Where in the animation to start, in seconds |
| `?BlendInTime` | Seconds to blend in from the current pose |
| `?BlendOutTime` | Seconds to blend back to the normal pose |

### Repeating
`?PlayCount := -1.0` ends at once with `Error`. To keep going, pass a large number such as `1000.0` and call `Stop()` when you are done.

For a pose that will not go away or an animation that is cut off, see [playing character animations](../../../uefn/03_UI_Presentation/CharacterAnimationPlayback.md).

## Declaration
```verse
# An interface for playing an animation on an object.
play_animation_controller<native><public> := interface<epic_internal>:
    # Play an animation sequence.
    PlayAndAwait<public>(AnimationSequence:animation_sequence, ?Layer:play_animation_layer = external {}, ?PlayRate:float = external {}, ?PlayCount:float = external {}, ?StartPositionSeconds:float = external {}, ?BlendInTime:float = external {}, ?BlendOutTime:float = external {})<suspends>:play_animation_result

    # Start an animation sequence and obtain an instance to query and manipulate.
    Play<public>(AnimationSequence:animation_sequence, ?Layer:play_animation_layer = external {}, ?PlayRate:float = external {}, ?PlayCount:float = external {}, ?StartPositionSeconds:float = external {}, ?BlendInTime:float = external {}, ?BlendOutTime:float = external {}):play_animation_instance
```

## Functions
| Function | Description |
| --- | --- |
| `PlayAndAwait` | Plays and waits for the end. Returns how it ended |
| `Play` | Starts playing and returns at once with an instance to control it |
| `GetPlayAnimationController` (extension) | Gets it from a character |

## Related
- [play_animation_instance](../play_animation_instance/README.md)
- [play_animation_layer](../play_animation_layer/README.md)
- [play_animation_result](../play_animation_result/README.md)
