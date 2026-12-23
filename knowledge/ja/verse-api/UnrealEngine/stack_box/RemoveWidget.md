# stack_box.RemoveWidget

> 要約: stack_box から widget を外す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Removes a slot containing the given widget
RemoveWidget<native><public>(Widget:widget):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `2 つ足して 1 つ RemoveWidget` → `removedA parent=none keptB parent=same slotsField=0`
- 確認済み（v44.00 実機、Get の読み返しと、画面の前後）: 画面: 1 つ目が消えて詰まった

## 仕様（宣言）
- 実機: 2 つ足して 1 つ外すと、外した方の親は none、残った方の親は stack_box のまま。
- 外した後の `Slots` は 0 のまま（実機）。
- 外すと後ろの子が詰まるか、場所を残すかは、`Hidden` / `Collapsed` の違いとは別の話で、外せば詰まる。未検証 レイアウトの見た目は実機で未確認。
- 外した widget は、別の入れ物（別の `stack_box`）へ `AddWidget` し直せる（widget の値は残る。再追加は実機で未確認）。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Remove(Box:stack_box, Item:widget):void =
    Box.RemoveWidget(Item)
```
