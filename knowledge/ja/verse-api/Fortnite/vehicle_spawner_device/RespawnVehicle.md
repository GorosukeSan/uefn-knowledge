# vehicle_spawner_device.RespawnVehicle

> 要約: 新しい乗り物をスポーンする。以前の乗り物は、新しい乗り物がスポーンする前に破壊される。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Spawns a new vehicle. The previous vehicle will be destroyed before a new vehicle spawns.
RespawnVehicle<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

respawnvehicle_example := class(creative_device):
    @editable
    Device:vehicle_spawner_sedan_device = vehicle_spawner_sedan_device{}

    OnBegin<override>()<suspends>:void =
        # 以前の乗り物を壊して新しい乗り物を出す。
        Device.RespawnVehicle()
```
