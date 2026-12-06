# item_granter_device.CycleToRandomItem

> 要約: ランダムなアイテムに切り替える。*Grant on Cycle*が設定されていれば`Agent`にそのアイテムを付与する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Cycles to a random item. If *Grant on Cycle* is set `Agent` will be granted the item.
CycleToRandomItem<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `CycleToRandomItem(P) ×5 で GetItemIndex の移り変わり` → `0->0->0->0->0->0`
