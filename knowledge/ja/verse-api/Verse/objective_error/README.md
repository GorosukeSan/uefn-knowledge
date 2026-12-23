# objective_error

> 要約: 目標のライフサイクル呼び出しを受け付けられないときに返されるエラー（抽象クラス）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Returned when an objective lifecycle call cannot be honored.
objective_error<native><public> := class<abstract><computes><castable>:
```

## 仕様（宣言）
- 実機の記録: 既定の `Activate` を 2 回呼んだときの 2 回目のエラーは、自作の派生ではなく engine が作ったエラー 1 件（`error(engine;)`）。`CanActivate` の拒否は上書きで返した自作エラーがそのまま `Activate` の結果になる（`error(1;)`）。
- 実機の記録: `Deactivate` を未開始で呼ぶ・`Activate` を Complete 後に呼ぶ、といった engine 側の拒否も `engine` のエラー 1 件。`CanDeactivate`・`CanComplete` の拒否では自作のエラーがそのまま返る。
