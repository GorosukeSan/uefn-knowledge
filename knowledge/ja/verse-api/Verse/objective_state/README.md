# objective_state

> 要約: 目標のライフサイクル状態を表す列挙型（`enum<open>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Lifecycle state of an objective.
objective_state<native><public> := enum<open>:
    # The objective is not running and has not completed.
    Inactive
    # The objective is running and has not completed.
    Active
    # The objective has completed.
    Complete
```

## 仕様（宣言）
- 実機の記録: 新しい objective は `Inactive`、`Activate` で `Active`、`Deactivate` で `Inactive` に戻る、`Complete` で `Complete`。
- 実機の記録: 未開始のまま `Complete` すると `Inactive` から直接 `Complete` になる。`Complete` 済みの objective への `Activate` はエラーで `Complete` のまま。
- 実機の記録（`progress_objective`）: 必要量に届いた値を `SetProgress` すると、Activate 前でも `Complete` になり、届かない値に戻すと `Active` に戻る（`progress_objective.SetProgress` ページを参照）。

## 例
```verse
using { /Verse.org/Progression }

StateName(S:objective_state)<computes>:string =
    case (S):
        objective_state.Inactive => "inactive"
        objective_state.Active => "active"
        objective_state.Complete => "complete"
        _ => "other"
```
