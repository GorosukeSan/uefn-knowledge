# animation_controller_state

> 要約: `animation_controller` の状態を表す列挙型。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices/CreativeAnimation`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# `animation_controller` states.
animation_controller_state<native><public> := enum:
```

## 値
```verse
InvalidObject  # The target of the animation is not an animatable prop. This could be because: * It is not a `creative_prop` that can be animated. * It was disposed or otherwise destroyed. * It has the 'Register with Structural Grid' option set in UEFN.
AnimationNotSet  # No animation has been successfully set via `animation_controller.SetAnimation`, or that animation has been cleared by a failed call to `animation_controller.SetAnimation`.
Stopped  # Animation has either never started, finished, or was explicitly stopped.
Playing  # Animation is playing.
Paused  # Animation is paused.
```
