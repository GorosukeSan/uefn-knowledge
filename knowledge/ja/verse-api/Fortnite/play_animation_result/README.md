# play_animation_result

> 要約: `PlayAndAwait` 要求の結果を表す列挙型。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Animation/PlayAnimation`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Result of a PlayAndAwait request.
play_animation_result<native><public> := enum:
```

## 値
```verse
Completed  # The animation completed successfully.
Interrupted  # The animation was interrupted whilst playing.
Error  # The animation encountered an error during initialization or whilst playing.
```
