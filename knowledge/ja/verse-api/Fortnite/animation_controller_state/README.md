# animation_controller_state

> 要約: `animation_controller` の状態を表す列挙型。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices/CreativeAnimation`

## 宣言
```verse
# `animation_controller` states.
animation_controller_state<native><public> := enum:
    # The target of the animation is not an animatable prop. This could be because:
    #  * It is not a `creative_prop` that can be animated.
    #  * It was disposed or otherwise destroyed.
    #  * It has the 'Register with Structural Grid' option set in UEFN.
    InvalidObject
    # No animation has been successfully set via `animation_controller.SetAnimation`, or that animation has been cleared by a failed call to `animation_controller.SetAnimation`.
    AnimationNotSet
    # Animation has either never started, finished, or was explicitly stopped.
    Stopped
    # Animation is playing.
    Playing
    # Animation is paused.
    Paused
```
