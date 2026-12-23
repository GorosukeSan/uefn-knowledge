# vehicle_mod_box_spawner_device.DespawnBox

> 要約: 出ている箱を消す。BoxDestroyedEvent は出ない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Despawn the box and clear the spawn timer without triggering `BoxDestroyEvent`. The respawn hologram will be visible, but will not progress without `StartSpawnTimer`. The device must be enabled.
DespawnBox<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `BoxDestroyedEvent を購読して DespawnBox` → `destroyedEvents=0 index=-99 spawned=false`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

despawnbox_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        # 出ている箱を消す。BoxDestroyedEvent は出ない。
        Device.DespawnBox()
```
