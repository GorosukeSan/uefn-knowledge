# supply_drop_spawner_device.DestroySpawnedDrops

> 要約: このデバイスがスポーンしたサプライドロップを破壊する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Destroys supply drops spawned by this device.
DestroySpawnedDrops<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `Spawn(P) → 8 秒待つ間のイベント → Lock → Unlock → Open(P) → DestroyBalloon → DestroySpawnedDrops → 1 秒 → イベント` → `after8s ev=[] | after destroy ev=[balloonPopped,landed,crateDestroyed]`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

destroyspawneddrops_example := class(creative_device):
    @editable
    Device:supply_drop_spawner_device = supply_drop_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.DestroySpawnedDrops()
```
