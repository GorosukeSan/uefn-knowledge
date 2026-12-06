# item_component.Drop

> 要約: アイテムをインベントリから出してワールドに置く。出せなければ失敗。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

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

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `インベントリの item を Drop[]` → `drop=ok items=0 parentInv=none`
