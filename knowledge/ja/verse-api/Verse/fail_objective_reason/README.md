# fail_objective_reason

> 要約: 目標の作業をもう達成できないことを表す `complete_objective_reason`。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# The objective's work can no longer be accomplished.
fail_objective_reason<native><public> := class(complete_objective_reason):
```

## 仕様（宣言）
- 実機の記録: `Complete(...)` に渡すと `OnComplete` の理由は `fail` として届く。
