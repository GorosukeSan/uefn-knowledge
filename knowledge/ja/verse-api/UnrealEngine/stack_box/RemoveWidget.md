# stack_box.RemoveWidget

> 要約: stack_box から widget を外す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Removes a slot containing the given widget
RemoveWidget<native><public>(Widget:widget):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `2 つ足して 1 つ RemoveWidget` → `removedA parent=none keptB parent=same slotsField=0`
