# trigger_base_device.SetMaxTriggerCount

> 要約: 発動できる回数の上限（0 は無制限）。GetTriggerCountRemaining で残り回数。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the maximum amount of times this device can trigger.
# * `0` can be used to indicate no limit on trigger count.
# * `MaxCount` is clamped between [0,20].
SetMaxTriggerCount<public>(MaxCount:int):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `SetMaxTriggerCount(2) → Trigger → 残り回数、0 に戻す` → `max=2 remaining=2->1 unlimitedRemaining=0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

setmaxtriggercount_example := class(creative_device):
    @editable
    Device:trigger_device = trigger_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetMaxTriggerCount(3)
        Print("残り {Device.GetTriggerCountRemaining()} 回")
```
