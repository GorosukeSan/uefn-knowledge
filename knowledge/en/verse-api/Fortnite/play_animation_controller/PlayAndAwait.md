# play_animation_controller.PlayAndAwait

> Summary: Play an animation sequence.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Animation/PlayAnimation`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Play an animation sequence.
PlayAndAwait<public>(AnimationSequence:animation_sequence, ?Layer:play_animation_layer = external {}, ?PlayRate:float = external {}, ?PlayCount:float = external {}, ?StartPositionSeconds:float = external {}, ?BlendInTime:float = external {}, ?BlendOutTime:float = external {})<suspends>:play_animation_result
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
