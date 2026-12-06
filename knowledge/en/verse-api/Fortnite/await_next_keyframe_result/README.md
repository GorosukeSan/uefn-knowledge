# await_next_keyframe_result

> Summary: Results for `animation_controller.AwaitNextKeyframe` function.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices/CreativeAnimation`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Results for `animation_controller.AwaitNextKeyframe` function.
await_next_keyframe_result<native><public> := enum:
```

## Values
```verse
KeyframeReached  # The next keyframe has been reached successfully.
NotPlaying  # No animation is currently playing and this function call has returned immediately.
AnimationAborted  # The animation was canceled either due to the object being destroyed, becoming invalid, or because it was moved via some other API.
```
