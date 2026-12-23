# vehicle_spawner_drivable_reboot_van_device.DisableRevive

> 要約: 復活シートを無効にする。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Disable the revival seat.
DisableRevive<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disablerevive_example := class(creative_device):
    @editable
    Device:vehicle_spawner_drivable_reboot_van_device = vehicle_spawner_drivable_reboot_van_device{}

    OnBegin<override>()<suspends>:void =
        Device.DisableRevive()
```
