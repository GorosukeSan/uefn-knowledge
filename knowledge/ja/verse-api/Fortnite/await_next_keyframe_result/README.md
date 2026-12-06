# await_next_keyframe_result

> 要約: `animation_controller.AwaitNextKeyframe` 関数の結果を表す列挙型。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices/CreativeAnimation`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Results for `animation_controller.AwaitNextKeyframe` function.
await_next_keyframe_result<native><public> := enum:
```

## 値
```verse
KeyframeReached  # The next keyframe has been reached successfully.
NotPlaying  # No animation is currently playing and this function call has returned immediately.
AnimationAborted  # The animation was canceled either due to the object being destroyed, becoming invalid, or because it was moved via some other API.
```
