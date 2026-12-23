# shooting_range_target_device.HopDown

> 要約: アクティブな（直立している）ターゲットを少し下げて、当てにくくする。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Moves an active (standing upright) target down slightly, in an effort to make it harder to hit.
HopDown<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hopdown_example := class(creative_device):
    @editable
    Device:shooting_range_target_device = shooting_range_target_device{}

    OnBegin<override>()<suspends>:void =
        Device.HopDown()
```
