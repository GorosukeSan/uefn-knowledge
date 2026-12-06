# item_granter_device.GetItemGrantCountAtIndex

> 要約: 指定した`Index`のアイテムについて、付与される個数を返す。`Index`が無効なら0を返す。*Cycle Behavior*が*Stop*なら`Index`は範囲内に収められ、*Wrap*なら剰余で折り返される。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the number of items this Item Granter will award for the item at the specified `Index`.
# This will return 0 if `Index` is invalid.
# If *Cycle Behavior* is *Stop*, `Index` is clamped to the number of items in the Item Granter.
# If *Cycle Behavior* is *Wrap*, `Index` is modulo'd to the number of items in the Item Granter.
GetItemGrantCountAtIndex<public>(Index:int)<transacts>:int = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetItemGrantCountAtIndex(0〜3 / -1)` → `[0..3]=3,3,3,3 -1=3`
