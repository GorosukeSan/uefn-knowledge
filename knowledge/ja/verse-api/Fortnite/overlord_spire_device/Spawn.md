# overlord_spire_device.Spawn

> 要約: スパイアをスポーンさせ、表示してコリジョンを有効にする。すでにスポーン済み、または破壊済みの場合は何もしない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Spawns the Spire, causing it to become visible and enabling collision
# *  Does nothing if the Spire is already spawned or destroyed
Spawn<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SpawnEvent を購読して Spawn` → `before: spawned=0 activated=0 destroyed=0 enabled=1 health=3000.000000/3000.000000 | after: spawned=1 activated=0 destroyed=0 enabled=1 health=3000.000000/3000.000000 spawnEvents=1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

spawn_example := class(creative_device):
    @editable
    Device:overlord_spire_device = overlord_spire_device{}

    OnBegin<override>()<suspends>:void =
        Device.Spawn()
```
