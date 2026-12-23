# overlord_spire_device.Destroy

> 要約: スパイアの体力をゼロにして破壊する。スポーンしていない、またはすでに破壊済みの場合は何もしない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the Spire's health to zero, destroying it.
# *  Does nothing if the Spire has not spawned or is already destroyed.
Destroy<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Spawn → DestroyEvent を購読して Destroy → もう一度 Spawn` → `destroyEvents=1 spawned=1 activated=0 destroyed=1 enabled=0 health=3000.000000/3000.000000 | spawnAfterDestroy: spawned=1 activated=0 destroyed=1 enabled=0 health=3000.000000/3000.000000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

destroy_example := class(creative_device):
    @editable
    Device:overlord_spire_device = overlord_spire_device{}

    OnBegin<override>()<suspends>:void =
        Device.Destroy()
```
