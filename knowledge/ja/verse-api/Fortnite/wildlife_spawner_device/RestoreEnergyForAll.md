# wildlife_spawner_device.RestoreEnergyForAll

> 要約: 出ている野生動物すべてのエネルギーを戻す。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Restores energy to wildlife by *Energy Restore Amount*.
RestoreEnergyForAll<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- v44.00: `Spawn → RestoreEnergyForAll` → `no error`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

restoreenergyforall_example := class(creative_device):
    @editable
    Device:wildlife_spawner_device = wildlife_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.RestoreEnergyForAll()
```
