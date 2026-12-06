# play_animation_layer

> 要約: アニメーションが再生される身体のレイヤーを表す列挙型。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Animation/PlayAnimation`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# The body layer an animation plays on.
play_animation_layer<native><public> := enum<open>:
```

## 値
```verse
FullBody  # The whole skeleton is driven by the animation.
UpperBody  # The animation plays on the upper body when the character is in motion.
```
