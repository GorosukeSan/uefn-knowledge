# prop_spawner_base_device.DestroyAllSpawnedObjects

> 要約: このデバイスからスポーンしたすべてのプロップを破棄する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Destroys all props spawned from this device.
DestroyAllSpawnedObjects<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

destroyallspawnedobjects_example := class(creative_device):
    @editable
    Device:physics_boulder_device = physics_boulder_device{}

    OnBegin<override>()<suspends>:void =
        Device.DestroyAllSpawnedObjects()
```
