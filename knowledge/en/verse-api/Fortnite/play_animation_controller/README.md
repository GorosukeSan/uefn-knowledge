# play_animation_controller

> Summary: An interface for playing an animation on an object.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Animation/PlayAnimation`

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
| Function | Description (digest) |
| --- | --- |
| [PlayAndAwait](PlayAndAwait.md) | Play an animation sequence. |
| [Play](Play.md) | Start an animation sequence and obtain an instance to query and manipulate. |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
