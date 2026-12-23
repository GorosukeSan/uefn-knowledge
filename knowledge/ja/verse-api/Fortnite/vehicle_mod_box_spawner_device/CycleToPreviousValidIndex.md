# vehicle_mod_box_spawner_device.CycleToPreviousValidIndex

> 要約: 前の使える MOD 番号へ戻す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# If the mod box is spawned, respawn it as the previous valid entry in the list without triggering `BoxDestroyEvent`.
# * If the mod box is not spawned, that will be the next mod box.
# * The list wraps, which means the last index is considered directly before the first index.
# * Does nothing if this device is disabled or *Possible Mods* is not set to `Custom List`.
CycleToPreviousValidIndex<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `CycleToPreviousValidIndex ×4 で GetCurrentIndex の移り変わり` → `-1->-1->-1->-1->-1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

cycletopreviousvalidindex_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.CycleToPreviousValidIndex()
        Print("MOD 番号 {Device.GetCurrentIndex()}")
```
