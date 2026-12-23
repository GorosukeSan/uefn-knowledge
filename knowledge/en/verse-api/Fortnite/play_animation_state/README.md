# play_animation_state

> Summary: The potential states of a play animation instance.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Animation/PlayAnimation`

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
