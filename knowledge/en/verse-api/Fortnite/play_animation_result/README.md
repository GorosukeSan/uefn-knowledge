# play_animation_result

> Summary: Result of a PlayAndAwait request.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Animation/PlayAnimation`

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
