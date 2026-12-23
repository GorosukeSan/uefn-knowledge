# overlay.RemoveWidget

> 要約: overlay から widget を外す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Removes a slot containing the given widget
RemoveWidget<native><public>(Widget:widget):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `AddWidget → RemoveWidget して親と Slots の数` → `afterRemove parent=none slotsField=0`
- 確認済み（v44.00 実機、Get の読み返しと、画面の前後）: 画面: 下の緑だけ消え、上の文字は残った

## 仕様（宣言）
- 実機: 外した後の親は none、`Slots` は 0 のまま。
- `canvas.RemoveWidget` では、同じ widget をもう一度外しても、子でない widget を渡してもエラーにならなかった（実機）。`overlay` で同じかは実機で未確認。
- 外した後の `overlay` の他の子は、残ったまま親は overlay のまま（`stack_box` では実機で確認）。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Remove(Root:overlay, Item:widget):void =
    Root.RemoveWidget(Item)
```
