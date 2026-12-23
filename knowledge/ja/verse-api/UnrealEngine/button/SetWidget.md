# button.SetWidget

> 要約: button の中身の widget を差し替える。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Sets the child widget slot.
SetWidget<native><public>(InSlot:button_slot):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Slot に T1 を入れて作り、SetWidget で T2 に差し替えて親を確認` → `initial child parent=none | after SetWidget: old=none new=same slotField=T1`

## 仕様（宣言）
- 実機: 差し替えた新しい中身の親は `button` になり、古い中身の親は none になった。古い中身は壊れず、別の入れ物にも使い回せる。
- 実機: `SetWidget` の後も `Slot` フィールドは最初に入れた中身のままだった（`slotField=T1`）。digest の「`SetSlot` では変わらない」の通りで、今の中身を知るには保持している参照か `GetParentWidget` を使う。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

SetLabel(Item:button, Label:widget):void =
    # ボタンの中身を差し替える
    Item.SetWidget(button_slot{Widget := Label})
```
