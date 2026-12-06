# animation_mode

> 要約: アニメーションの再生モードを表す列挙型。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices/CreativeAnimation`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Animation play modes.
animation_mode<native><public> := enum:
```

## 値
```verse
OneShot  # Stop after playing the animation once.
PingPong  # Reverse direction after reaching the final `keyframe_delta`, then play the animation in reverse.
Loop  # Play the animation in a loop. This requires the animation ends exactly where it began.
```
