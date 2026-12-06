# item_granter_device.GrantItem

> 要約: `Agent`にアイテムを付与する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Grants an item to `Agent`.
GrantItem<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ItemGrantedEvent / GrantItemWithCountEvent を購読して GrantItem(P)` → `granted=0 withCount=0 lastCount=-99 index=0`
