# play_animation_instance.IsPlaying

> Summary: Helper function that succeeds if the state is Playing, BlendingIn, or BlendingOut.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Animation/PlayAnimation`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Helper function that succeeds if the state is Playing, BlendingIn, or BlendingOut.
IsPlaying<public>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
