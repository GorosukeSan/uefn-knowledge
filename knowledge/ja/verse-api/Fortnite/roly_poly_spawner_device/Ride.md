# roly_poly_spawner_device.Ride

> 要約: `Agent` を、スポーンしたローリーポリーの乗り手にしようと試みる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Attempt to set 'agent' as the spawned Roly Poly's rider.
Ride<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
