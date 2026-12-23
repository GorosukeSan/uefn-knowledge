# item_component.PickUp

> 要約: ワールドにあるアイテムを指定したインベントリに入れる。入れられなければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
# Fails if this item is already in an inventory, or the inventory cannot accept the item.
PickUp<native><public>(Inventory:inventory_component)<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 挙動のまとめ
- 世界に置いた held item は `fort_item_pickup_interactable_component` でプレイヤーが拾う（Verse からは PickUp でも入れられる）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `シーンに置いた item を PickUp[Inv]` → `pickup=ok items=1`
- 片側だけ確認（v44.00 実機）: `Drop[] で出した item を PickUp[Inv] → もう一度（入っているので失敗するか）` → `pickUp=ok again=ok parent=Inv events: add=1 remove=0 equip=0 unequip=0 changeInv=1(none->Inv) changeEq=0(?)`

## 例
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Take(Item:item_component, Bag:inventory_component)<transacts>:void =
    if (Item.PickUp[Bag]):
        Print("picked up")
```
