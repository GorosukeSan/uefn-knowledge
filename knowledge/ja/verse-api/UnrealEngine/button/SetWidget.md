# button.SetWidget

> 要約: button の中身の widget を差し替える。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Sets the child widget slot.
SetWidget<native><public>(InSlot:button_slot):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Slot に T1 を入れて作り、SetWidget で T2 に差し替えて親を確認` → `initial child parent=none | after SetWidget: old=none new=same slotField=T1`
