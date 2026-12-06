# play_animation_controller.Play

> Summary: Start an animation sequence and obtain an instance to query and manipulate.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Animation/PlayAnimation`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Start an animation sequence and obtain an instance to query and manipulate.
Play<public>(AnimationSequence:animation_sequence, ?Layer:play_animation_layer = external {}, ?PlayRate:float = external {}, ?PlayCount:float = external {}, ?StartPositionSeconds:float = external {}, ?BlendInTime:float = external {}, ?BlendOutTime:float = external {}):play_animation_instance
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
