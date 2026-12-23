# supply_drop_spawner_device.DestroyBalloon

> 要約: 気球を破壊して、サプライクレートを自由落下させる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Destroys the balloon and causes the supply crate to freefall.
DestroyBalloon<public>():void = external {}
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

destroyballoon_example := class(creative_device):
    @editable
    Device:supply_drop_spawner_device = supply_drop_spawner_device{}

    OnBegin<override>()<suspends>:void =
        # 気球を壊して、クレートを自由落下させる。
        Device.DestroyBalloon()
```
