# player_counter_device.IncrementTargetCount

> 要約: 目標人数を 1 増やす。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Increments *Target Player Count* by `1`. Immediately triggers a new comparison.
IncrementTargetCount<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `IncrementTargetCount → GetTargetCount` → `target=2->3`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

incrementtargetcount_example := class(creative_device):
    @editable
    Device:player_counter_device = player_counter_device{}

    OnBegin<override>()<suspends>:void =
        Device.IncrementTargetCount()
        Print("目標 {Device.GetTargetCount()} 人")
```
