# play_animation_result

> Summary: Result of a PlayAndAwait request.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Animation/PlayAnimation`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Result of a PlayAndAwait request.
play_animation_result<native><public> := enum:
```

## Values
```verse
Completed  # The animation completed successfully.
Interrupted  # The animation was interrupted whilst playing.
Error  # The animation encountered an error during initialization or whilst playing.
```
