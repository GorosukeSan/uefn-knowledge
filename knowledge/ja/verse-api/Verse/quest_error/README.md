# quest_error

> 要約: クエスト参加の呼び出しを受け付けられないときに返されるエラー（抽象クラス）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Returned when a quest membership call cannot be honored.
quest_error<native><public> := class<abstract><computes><castable>:
```

## 仕様（宣言）
- 実機の記録: 同じ参加者で 2 回 `Join` したときの 2 回目は engine 側のエラー（`error(engine;)`）。`CanJoin` の拒否は上書きで返した自作エラーがそのまま `Join` の結果になる（`error(1;)`）。
- 実機の記録: 未参加で `Abandon`・Complete 済みの quest への `Join` も engine 側のエラー。`CanAbandon` の拒否は自作エラーが返る（`error(2;)`）。
