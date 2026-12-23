# vehicle_spawner_baller_device.RefillEnergy

> 要約: 乗り物のエネルギーを補充する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Refills the vehicle's energy.
RefillEnergy<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

refillenergy_example := class(creative_device):
    @editable
    Device:vehicle_spawner_baller_device = vehicle_spawner_baller_device{}

    OnBegin<override>()<suspends>:void =
        Device.RefillEnergy()
```
