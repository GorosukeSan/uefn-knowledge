# item_granter_device.ClearSaveData

> 要約: `Agent`の保存データを消去し、オフライン中にアイテムを受け取れないようにする。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Clears saved data for `Agent`, preventing them from receiving items while offline. This only works when *Grant While Offline* is set to *Yes*.
ClearSaveData<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- *Grant While Offline*が*Yes*のときだけ機能する。
