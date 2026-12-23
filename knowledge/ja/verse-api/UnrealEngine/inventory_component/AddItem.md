# inventory_component.AddItem

> 要約: アイテム（item_component を持つ entity）をインベントリに入れる。結果は result（成功なら追加・変更されたアイテム）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Adds the item to this inventory only, ignoring sub-inventories. Fails if no items could be added.
AddItem<native><final><public>(Item:entity, ?AllowMergeItems:logic = external {})<transacts>:result(add_item_result, []add_item_error)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）

## 挙動のまとめ
- 同じ item をもう一度 AddItem しても成功し、イベントは増えない（確認済み（v44.00 実機）: items=1 と イベントが 1 回のまま）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `空のインベントリに item 1 つを AddItem` → `ok=added=1 modified=0 items=1 parentIsInvEntity=true`
- 片側だけ確認（v44.00 実機）: `同じ item を 2 回 AddItem` → `first=ok second=ok items=1`
- 片側だけ確認（v44.00 実機）: `item_component の無い entity を AddItem` → `plain=error items=0`
- 片側だけ確認（v44.00 実機）: `AddItem の戻り値の AddedItems と、AddItemEvent / ChangeInventoryEvent` → `ret=added=1 modified=0 addedIsItem=t events: add=1 remove=0 equip=0 unequip=0 changeInv=1(none->Inv) changeEq=0(?)`
- 片側だけ確認（v44.00 実機）: `同じ item を 2 回 AddItem（2 回目のエラーの数とイベント）` → `first=ok second=ok events: add=1 remove=0 equip=0 unequip=0 changeInv=1(none->Inv) changeEq=0(?)`
- 片側だけ確認（v44.00 実機）: `AllowMergeItems := false / true で item を 2 つ入れる（重ねられない普通の item）` → `noMerge=ok merge=ok added=1 modified=0 items=2`
- 片側だけ確認（v44.00 実機）: `インベントリ A に入っている item を、別のインベントリ B に AddItem` → `addToInv=ok moveToOther=ok parent=other invItems=0 events: add=1 remove=1 equip=0 unequip=0 changeInv=2(none->other) changeEq=0(?)`

## 例
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Pick(Bag:inventory_component, Item:entity)<transacts>:void =
    R := Bag.AddItem(Item)
    if (Added := R.GetSuccess[]):
        Print("added: {Added.AddedItems.Length}")
    else:
        Print("could not add")
```
