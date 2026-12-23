# wildlife_spawner_device.Ride

> 要約: agent をいちばん近い野生動物の所へ移して乗せる（RiddenEvent）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Teleports `Agent` to the nearest wildlife, then `Agent` mounts that wildlife.
Ride<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Spawn → Ride(P) → RiddenEvent、Dismount(P) → DismountedEvent` → `riddenEvents=0 dismountedEvents=0 canRide=false`
<!-- CHK:BEGIN -->

## 注意点
- canRide が false の配置では RiddenEvent は出なかった。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

ride_example := class(creative_device):
    @editable
    Device:wildlife_spawner_device = wildlife_spawner_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人を一番近い野生動物に乗せる。
        Device.Ride(Agent)
```
