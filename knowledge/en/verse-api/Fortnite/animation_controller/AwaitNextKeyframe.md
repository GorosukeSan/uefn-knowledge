# animation_controller.AwaitNextKeyframe

> Summary: Suspends at the callsite until the next `keyframe_delta` is finished. This will also return if the animation is aborted or not playing. See `await_next_keyframe_result` if your code needs to take different paths based on why `AwaitNextKeyframe` returned.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices/CreativeAnimation`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Suspends at the callsite until the next `keyframe_delta` is finished. This will also return if the animation is aborted or not playing. See `await_next_keyframe_result` if your code needs to take different paths based on why `AwaitNextKeyframe` returned.
AwaitNextKeyframe<native><public>()<suspends>:await_next_keyframe_result
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
