# objective_state

> 要約: 目標のライフサイクル状態を表す列挙型（`enum<open>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Progression`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Lifecycle state of an objective.
objective_state<native><public> := enum<open>:
```

## 値
```verse
Inactive  # The objective is not running and has not completed.
Active  # The objective is running and has not completed.
Complete  # The objective has completed.
```
