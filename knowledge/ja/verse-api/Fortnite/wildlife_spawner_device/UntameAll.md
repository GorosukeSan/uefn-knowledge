# wildlife_spawner_device.UntameAll

> 要約: 仲間になっている野生動物をすべて野生に戻す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Untames all wildlife.
UntameAll<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Spawn → Tame(P) → UntamedEvent を購読して UntameAll` → `untamedEvents=1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

untameall_example := class(creative_device):
    @editable
    Device:wildlife_spawner_device = wildlife_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.UntameAll()
```
