# player_counter_device.CompareToTarget

> 要約: 今の人数を目標と比べて CountSucceedsEvent か CountFailsEvent を出す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Triggers an evaluation of the current count vs *Target Player Count*, signaling `CountSucceedsEvent` or `CountFailsEvent` based on the evaluation result.
CompareToTarget<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `目標 1 で 0 人のとき・1 人のときに CompareToTarget → 成功 / 失敗イベントの累計` → `count0:(ok=0,fail=1) afterRegister:(ok=2,fail=1)`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

comparetotarget_example := class(creative_device):
    @editable
    Device:player_counter_device = player_counter_device{}

    OnBegin<override>()<suspends>:void =
        Device.CountSucceedsEvent.Subscribe(OnSucceeded)
        Device.CountFailsEvent.Subscribe(OnFailed)
        Device.CompareToTarget()

    OnSucceeded():void =
        Print("人数が目標に届いた")

    OnFailed():void =
        Print("人数が目標に届かない")
```
