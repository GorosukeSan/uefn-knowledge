# play_animation_state

> 要約: 再生アニメーションのインスタンスがとりうる状態を表す列挙型。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Animation/PlayAnimation`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# The potential states of a play animation instance.
play_animation_state<native><public> := enum:
```

## 値
```verse
BlendingIn  # The animation is blending in.
Playing  # The animation has blended in, is playing, and has not begun blending out.
BlendingOut  # The animation is playing and is blending out.
Completed  # The animation completed successfully.
Stopped  # The animation was stopped internally.
Interrupted  # The animation was interrupted externally.
Error  # An error occurred at creation or during playback.
```
