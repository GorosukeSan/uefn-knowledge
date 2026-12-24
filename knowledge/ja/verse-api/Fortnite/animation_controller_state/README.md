# animation_controller_state

> 要約: 小道具の動きが今どうなっているかです。[animation_controller](../animation_controller/README.md)の`GetState()`が返します。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices/CreativeAnimation`

## 使い方
次の例は、レバーを引くたびに、動いている床を止めたり動かしたりします。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices/CreativeAnimation }

TogglePlayback(Controller:animation_controller):void =
    if (Controller.GetState() = animation_controller_state.Playing):
        Controller.Pause()
    else:
        Controller.Play()
```

小道具が動かないときは、まずこの値を見ます。`AnimationNotSet`なら`SetAnimation`が効いていない、`InvalidObject`ならその小道具は動かせない、と分かります。

## 動きと注意点
間違った動きを`SetAnimation`に渡すと、前に入れた動きも消えて`AnimationNotSet`になります。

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

## 値
| 値 | 意味 |
| --- | --- |
| `InvalidObject` | 動かせない小道具、または消えた小道具 |
| `AnimationNotSet` | 動きがまだ入っていない |
| `Stopped` | まだ始めていない、終わった、または止めた |
| `Playing` | 動いている |
| `Paused` | 一時停止している |

## 関連
- [animation_controller](../animation_controller/README.md)
