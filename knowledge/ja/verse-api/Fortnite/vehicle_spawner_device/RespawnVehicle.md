# vehicle_spawner_device.RespawnVehicle

> 要約: 新しい乗り物をスポーンする。以前の乗り物は、新しい乗り物がスポーンする前に破壊される。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Spawns a new vehicle. The previous vehicle will be destroyed before a new vehicle spawns.
RespawnVehicle<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
