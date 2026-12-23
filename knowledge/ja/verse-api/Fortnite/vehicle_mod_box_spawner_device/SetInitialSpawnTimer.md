# vehicle_mod_box_spawner_device.SetInitialSpawnTimer

> 要約: 最初に箱が出るまでの秒数を設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Set the remaining time (in seconds) on the initial spawn timer (clamped to a minimum of `0.0`). The device must be enabled.
# * Even if the initial spawn timer is not currently active, this sets its length.
SetInitialSpawnTimer<public>(Time:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetInitialSpawnTimer(3.0) → GetInitialSpawnTimerLength、元に戻す` → `before=0.000000 after=3.000000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setinitialspawntimer_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetInitialSpawnTimer(3.0)
```
