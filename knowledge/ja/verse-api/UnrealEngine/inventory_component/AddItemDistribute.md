# inventory_component.AddItemDistribute

> 要約: アイテムを、このインベントリか中にある入れ子のインベントリのうち入れられるところへ入れる。結果は result。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Adds the item to this inventory, including sub-inventories. Fails if no items could be added.
AddItemDistribute<native><final><public>(Item:entity, ?AllowMergeItems:logic = external {})<transacts>:result(add_item_result, []add_item_error)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）

## 挙動のまとめ
- 入れ子の Sub がある Inv では、何もしなければ Inv 自身に入った。Sub の entity の component が find_inventory_event で Sub を選ぶと Sub に入った（確認済み（v44.00 実機）: 選ばないとき Inv・選ぶと Sub の 2 方向）。
- プレイヤーの根のインベントリにアサルトライフル / held item を AddItemDistribute するとエラーで、どこにも入らなかった。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `入れ子のインベントリ Sub を持つ Inv に AddItemDistribute` → `subAdded=ok distribute=ok added=1 placedIn=Inv invItems=2 subItems=0`
- 片側だけ確認（v44.00 実機）: `入れ子の無いインベントリで AddItemDistribute（AddItem と同じになるか）とイベント` → `ret=added=1 parent=Inv events: add=1 remove=0 equip=0 unequip=0 changeInv=1(none->Inv) changeEq=0(?)`
- 片側だけ確認（v44.00 実機）: `入れ子 Sub の component が find_inventory_event で Sub を優先度 5 で選ぶ → AddItemDistribute` → `ret=ok placedIn=Sub spy: find=1:set(prio=1.000000) addQ=2(mine) removeQ=0 equipQ=0 unequipQ=0`

## 例
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Pick(Bag:inventory_component, Item:entity)<transacts>:void =
    # 入れ子のインベントリも含めて入れる
    R := Bag.AddItemDistribute(Item, ?AllowMergeItems := true)
    if (Added := R.GetSuccess[]):
        Print("added: {Added.AddedItems.Length}")
    else:
        Print("could not add")
```
