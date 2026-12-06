# item_component.PickUp

> 要約: ワールドにあるアイテムを指定したインベントリに入れる。入れられなければ失敗。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Itemization`

## 宣言
```verse
# Fails if this item is already in an inventory, or the inventory cannot accept the item.
PickUp<native><public>(Inventory:inventory_component)<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `シーンに置いた item を PickUp[Inv]` → `pickup=ok items=1`
