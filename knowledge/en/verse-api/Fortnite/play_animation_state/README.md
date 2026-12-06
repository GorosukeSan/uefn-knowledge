# play_animation_state

> Summary: The potential states of a play animation instance.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Animation/PlayAnimation`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# The potential states of a play animation instance.
play_animation_state<native><public> := enum:
```

## Values
```verse
BlendingIn  # The animation is blending in.
Playing  # The animation has blended in, is playing, and has not begun blending out.
BlendingOut  # The animation is playing and is blending out.
Completed  # The animation completed successfully.
Stopped  # The animation was stopped internally.
Interrupted  # The animation was interrupted externally.
Error  # An error occurred at creation or during playback.
```
