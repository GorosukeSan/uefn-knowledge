# play_animation_result

> 要約: `PlayAndAwait` 要求の結果を表す列挙型。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Animation/PlayAnimation`

## 宣言
```verse
# Result of a PlayAndAwait request.
play_animation_result<native><public> := enum:
    # The animation completed successfully.
    Completed
    # The animation was interrupted whilst playing.
    Interrupted
    # The animation encountered an error during initialization or whilst playing.
    Error
```
