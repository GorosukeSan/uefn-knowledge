# play_animation_layer

> 要約: アニメーションを、体のどこに再生するかの指定です。全身か、上半身だけかを選びます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Animation/PlayAnimation`

## 使い方
[play_animation_controller](../play_animation_controller/README.md)の`Play`に`?Layer`で渡します。次の例は、歩きながら手を振らせます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Animation/PlayAnimation }
using { /Verse.org/Assets }

WaveWhileWalking(Controller:play_animation_controller, Wave:animation_sequence):play_animation_instance =
    Controller.Play(Wave, ?Layer := play_animation_layer.UpperBody)
```

## 動きと注意点
上半身だけになるのは、キャラクターが動いている間です。立ち止まって向きを変えると、上半身と下半身がずれて見えることがあります。止まっている場面では`FullBody`を選びます。

## 宣言
```verse
# The body layer an animation plays on.
play_animation_layer<native><public> := enum<open>:
    # The whole skeleton is driven by the animation.
    FullBody
    # The animation plays on the upper body when the character is in motion.
    UpperBody
```

## 値
| 値 | 意味 |
| --- | --- |
| `FullBody` | 全身を動かす |
| `UpperBody` | 動いている間は、上半身だけを動かす |

## 関連
- [play_animation_controller](../play_animation_controller/README.md)
