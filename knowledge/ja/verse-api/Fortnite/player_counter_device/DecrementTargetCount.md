# player_counter_device.DecrementTargetCount

> 要約: 目標人数を 1 減らす。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Decrements *Target Player Count* by `1`. Immediately triggers a new comparison.
DecrementTargetCount<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `目標 0 と 2 から DecrementTargetCount` → `0-1=0 2-1=1`
<!-- CHK:BEGIN -->

## 注意点
- 目標が 0 のときに減らしても 0 のままだった。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

decrementtargetcount_example := class(creative_device):
    @editable
    Device:player_counter_device = player_counter_device{}

    OnBegin<override>()<suspends>:void =
        Device.DecrementTargetCount()
        Print("目標 {Device.GetTargetCount()} 人")
```
