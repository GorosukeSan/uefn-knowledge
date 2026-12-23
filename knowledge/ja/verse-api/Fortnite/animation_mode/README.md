# animation_mode

> 要約: アニメーションの再生モードを表す列挙型。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices/CreativeAnimation`

## 宣言
```verse
# Animation play modes.
animation_mode<native><public> := enum:
    # Stop after playing the animation once.
    OneShot
    # Reverse direction after reaching the final `keyframe_delta`, then play the animation in reverse.
    PingPong
    # Play the animation in a loop. This requires the animation ends exactly where it began.
    Loop
```
