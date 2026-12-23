# inventory_component.CanRemoveItem

> 要約: RemoveItem できるかだけを調べる（外さない）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Returns a failure reason if the provided item is not present or cannot be removed.
(Inventory:inventory_component).CanRemoveItem<native><public>(Item:entity)<transacts>:result(false, []remove_item_error)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `inventory_component` の値に対して `X.CanRemoveItem(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `入れる前 / 入れた後の CanRemoveItem` → `notInInventory=error inInventory=ok itemsAfter=1`
- 片側だけ確認（v44.00 実機）: `装備中の item で CanRemoveItem（外さない・イベントが出ないか）` → `equippedCanRemove=ok stillIn=1 events: add=1 remove=0 equip=1 unequip=0 changeInv=1(none->Inv) changeEq=1(t)`

## 例
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

CanDrop(Bag:inventory_component, Item:entity)<transacts>:logic =
    R := Bag.CanRemoveItem(Item)
    if (R.GetError[]):
        false
    else:
        true
```
