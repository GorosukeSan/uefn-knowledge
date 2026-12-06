# fishing_zone_device.Restock

> 要約: 釣り上げて取り除かれたアイテムをすべて在庫に戻す。*Pool Type* が *Device Inventory* のときのみ動作する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns all caught and removed items to the inventory. This only works when *Pool Type* is set to *Device Inventory*.
Restock<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- *Pool Type* が *Device Inventory* のときのみ動作
