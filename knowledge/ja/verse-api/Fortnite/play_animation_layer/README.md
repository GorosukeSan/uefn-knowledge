# play_animation_layer

> 要約: アニメーションが再生される身体のレイヤーを表す列挙型。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Animation/PlayAnimation`

## 宣言
```verse
# The body layer an animation plays on.
play_animation_layer<native><public> := enum<open>:
    # The whole skeleton is driven by the animation.
    FullBody
    # The animation plays on the upper body when the character is in motion.
    UpperBody
```
