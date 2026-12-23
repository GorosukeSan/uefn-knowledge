# complete_objective_reason

> 要約: 目標が完了した理由を表す抽象クラス。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Why an objective completed.
complete_objective_reason<native><public> := class<abstract><castable>:
```

## 仕様（宣言）
- 実機の記録: `Complete` に渡した理由は、そのまま `OnComplete` に届く（`fail`、`succeed`）。quest では participant・collection にも同じ理由が届く。
- 実機の記録: 一度 `succeed` で完了した objective に `fail` で `Complete` すると結果は `ok` で、`OnComplete(fail)` がもう一度呼ばれ、`State` は `Complete` のまま。
