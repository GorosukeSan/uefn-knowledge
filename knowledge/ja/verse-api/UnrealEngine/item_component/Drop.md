# item_component.Drop

> 要約: アイテムをインベントリから出してワールドに置く。出せなければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
# Removes the item from its inventory and places it in the simulation world. Works on orphaned items i.e. outside the world or any inventory.
# Fails if the item is already a pickup. The transform of the item will not be altered except to unparent it from any inventory.
(/UnrealEngine.com/Itemization/item_component:)Drop<native><public>()<transacts><decides>:void

# Removes the item from its inventory and places it in the simulation world. Works on orphaned items i.e. outside the world or any inventory.
# Fails if the item is already in the world. The transform of the dropped item will be set to WorldTransform.
(/UnrealEngine.com/Itemization/item_component:)Drop<native><public>(WorldTransform:(/Verse.org/SpatialMath:)transform)<transacts><decides>:void
```

- オーバーロード: 2 個

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 挙動のまとめ
- **もう一度 Drop しても成功した**（digest は「既に世界にあれば失敗」）（確認済み（v44.00 実機）: 位置指定の版と位置なしの版の 2 方向）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `インベントリの item を Drop[]` → `drop=ok items=0 parentInv=none`
- 片側だけ確認（v44.00 実機）: `Drop[WorldTransform] で位置を指定して出す → もう一度 Drop` → `dropAt=ok pos=(L=333.000000,U=0.000000,F=0.000000) inScene=t parentInv=none dropAgain=ok events: add=1 remove=1 equip=0 unequip=0 changeInv=1(none->Inv) changeEq=0(?)`
- 片側だけ確認（v44.00 実機）: `どこにも入っていない item（シーンの外）を Drop[] → もう一度` → `orphanDrop=ok inScene=t again=ok`

## 例
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Throw(Item:item_component)<transacts>:void =
    # インベントリから出して世界に置く
    if (Item.Drop[]):
        Print("dropped")
```
