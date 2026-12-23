# succeed_objective_reason

> 要約: 目標の作業が達成されたことを表す `complete_objective_reason`。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# The objective's work was accomplished.
succeed_objective_reason<native><public> := class(complete_objective_reason):
```

## 仕様（宣言）
- 実機の記録: `Complete(...)` に渡すと `OnComplete` の理由は `succeed` として届く。
