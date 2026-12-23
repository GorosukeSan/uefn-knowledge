# inventory_component.CanAddItem

> 要約: AddItem できるかだけを調べる（入れない）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Returns a failure reason (such as being full) if the provided item entity cannot be added. Does not consider sub-inventories.
(Inventory:inventory_component).CanAddItem<native><public>(Item:entity, ?AllowMergeItems:logic = external {})<transacts>:result(false, []add_item_error)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `inventory_component` の値に対して `X.CanAddItem(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `空のインベントリで CanAddItem` → `can=ok itemsAfter=0`
- 片側だけ確認（v44.00 実機）: `CanAddItem: 空 / 入っている item / item_component の無い entity。CanAddItem でイベントが出ないか` → `empty=ok alreadyIn=ok noItemComponent=error eventsFromCanAdd: add=1 remove=0 equip=0 unequip=0 changeInv=1(none->Inv) changeEq=0(?)`

## 例
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

HasRoom(Bag:inventory_component, Item:entity)<transacts>:logic =
    # 実際には入れず、入れられるかだけを調べる
    R := Bag.CanAddItem(Item)
    if (R.GetError[]):
        false
    else:
        true
```
