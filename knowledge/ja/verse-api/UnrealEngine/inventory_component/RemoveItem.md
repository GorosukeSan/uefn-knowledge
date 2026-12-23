# inventory_component.RemoveItem

> 要約: アイテムをインベントリから外す。結果は result（成功なら外した量など）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Removes an item from this inventory or its descendent inventories. Fails if the item could not be removed.
RemoveItem<native><final><public>(Item:entity)<transacts>:result(remove_item_result, []remove_item_error)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）

## 挙動のまとめ
- 入っていない item ではエラー 1 件、イベントは出ない（確認済み（v44.00 実機）: 2 方向）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `AddItem した item を RemoveItem ×2` → `first=ok amount=1 second=error items=0 itemInScene=false`
- 片側だけ確認（v44.00 実機）: `RemoveItem の戻り値（RemovedAmount・RemovedItems・Inventory・ModifiedItem）とイベント` → `ret=amount=1 items=1 invIsSelf=t modified=none events: add=1 remove=1 equip=0 unequip=0 changeInv=1(none->Inv) changeEq=0(?)`
- 片側だけ確認（v44.00 実機）: `入れていない item を RemoveItem（エラーの数とイベント）` → `notIn=error(1) events: add=0 remove=0 equip=0 unequip=0 changeInv=0(?->?) changeEq=0(?)`
- 片側だけ確認（v44.00 実機）: `装備中の item を RemoveItem（UnequipItemEvent が出るか）` → `removeEquipped=ok isEquippedAfter=f equippedItems=0 events: add=1 remove=1 equip=1 unequip=1 changeInv=1(none->Inv) changeEq=2(f)`

## 例
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Discard(Bag:inventory_component, Item:entity)<transacts>:void =
    R := Bag.RemoveItem(Item)
    if (Removed := R.GetSuccess[]):
        Print("removed: {Removed.RemovedItems.Length}")
    else:
        Print("could not remove")
```
