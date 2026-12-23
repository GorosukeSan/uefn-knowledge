# play_animation_state

> 要約: 再生アニメーションのインスタンスがとりうる状態を表す列挙型。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Animation/PlayAnimation`

## 宣言
```verse
# The potential states of a play animation instance.
play_animation_state<native><public> := enum:
    # The animation is blending in.
    BlendingIn
    # The animation has blended in, is playing, and has not begun blending out.
    Playing
    # The animation is playing and is blending out.
    BlendingOut
    # The animation completed successfully.
    Completed
    # The animation was stopped internally.
    Stopped
    # The animation was interrupted externally.
    Interrupted
    # An error occurred at creation or during playback.
    Error
```
