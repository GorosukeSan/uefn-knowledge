# inventory_component.CanAddItemDistribute

> 要約: AddItemDistribute できるかだけを調べる（入れない）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Returns a failure reason (such as being full) if the provided item entity cannot be added. AddItemDistribute allows the item to enter sub-inventories.
(Inventory:inventory_component).CanAddItemDistribute<native><public>(Item:entity, ?AllowMergeItems:logic = external {})<transacts>:result(false, []add_item_error)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `inventory_component` の値に対して `X.CanAddItemDistribute(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `入れ子のインベントリを持つ Inv で CanAddItemDistribute` → `can=ok invItemsAfter=1 subItemsAfter=0 parentInv=none`
- 片側だけ確認（v44.00 実機）: `入れ子の無いインベントリで CanAddItemDistribute（item / item_component なし）` → `item=ok plain=error itemsAfter=0`

## 例
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

HasRoom(Bag:inventory_component, Item:entity)<transacts>:logic =
    R := Bag.CanAddItemDistribute(Item)
    if (R.GetError[]):
        false
    else:
        true
```
