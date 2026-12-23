# await_next_keyframe_result

> Summary: Results for `animation_controller.AwaitNextKeyframe` function.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices/CreativeAnimation`

## Declaration
```verse
# Results for `animation_controller.AwaitNextKeyframe` function.
await_next_keyframe_result<native><public> := enum:
    # The next keyframe has been reached successfully.
    KeyframeReached
    # No animation is currently playing and this function call has returned immediately.
    NotPlaying
    # The animation was canceled either due to the object being destroyed, becoming invalid, or because it was moved via some other API.
    AnimationAborted
```
