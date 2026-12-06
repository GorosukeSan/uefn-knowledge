# fort_character.EliminatedEvent

> 要約: `fort_character` がマッチから倒されたときに通知される。`elimination_result` を送る `listenable`。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Characters`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Signaled when this `fort_character` is eliminated from the match.
EliminatedEvent<public>():listenable(elimination_result)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
