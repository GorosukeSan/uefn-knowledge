# await_next_keyframe_result

> 要約: `animation_controller.AwaitNextKeyframe` 関数の結果を表す列挙型。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices/CreativeAnimation`

## 宣言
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
