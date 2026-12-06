# player_ui.RemoveWidget

> 要約: player_ui から widget を外す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Removes `Widget` from this `player_ui`.
RemoveWidget<native><public>(Widget:widget):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `AddWidget → RemoveWidget、2 回目の RemoveWidget、足していない widget の RemoveWidget` → `added: parent=none root=same | removed: parent=none | removeTwice/neverAdded=no error`
