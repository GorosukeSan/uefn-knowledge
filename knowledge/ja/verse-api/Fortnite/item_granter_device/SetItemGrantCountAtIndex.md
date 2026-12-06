# item_granter_device.SetItemGrantCountAtIndex

> 要約: 指定した`ItemIndex`のアイテムについて、付与する個数を`Count`に設定する。*Cycle Behavior*が*Stop*なら`ItemIndex`は範囲内に収められ、*Wrap*なら剰余で折り返される。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the number of items this Item Granter will award for the item at the specified `ItemIndex`.
# `Count` must be greater than 0.
# If *Cycle Behavior* is *Stop*, `ItemIndex` is clamped to the number of items in the Item Granter.
# If *Cycle Behavior* is *Wrap*, `ItemIndex` is modulo'd to the number of items in the Item Granter.
SetItemGrantCountAtIndex<public>(ItemIndex:int, Count:int):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetItemGrantCountAtIndex(0, 3) → Get、範囲外の 50 番にも` → `index0 0->3 index50 set3 -> 3`

## 注意点
- `Count`は0より大きくする必要がある。
