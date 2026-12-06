# item_granter_device.RestockItems

> 要約: デバイスの在庫を開始時の数量に戻す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Restocks this device back to its starting inventory count.
RestockItems<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `RestockItems → GetItemGrantCountAtIndex` → `counts[0..3]=3,3,3,3`
