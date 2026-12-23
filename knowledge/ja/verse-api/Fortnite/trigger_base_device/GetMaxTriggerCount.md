# trigger_base_device.GetMaxTriggerCount

> 要約: このデバイスがトリガーできる最大回数を返す。`0` は回数に上限がないことを表す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Gets the maximum amount of times this device can trigger.
# * `0` indicates no limit on trigger count.
GetMaxTriggerCount<public>()<transacts>:int = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 確認済み（v44.00 実機、読み返しと、上限で止まったイベント数）: `SetMaxTriggerCount(2) → Trigger ×3（発動数を数える）→ Reset → 残り → 0 に戻す` → `max0=0 remain0=0 | max2=2 remain=2 | after1=1 | after3=0 events=2 | afterReset=2 eventsAfterResetTrigger=3`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getmaxtriggercount_example := class(creative_device):
    @editable
    Device:trigger_device = trigger_device{}

    OnBegin<override>()<suspends>:void =
        Print("最大回数 {Device.GetMaxTriggerCount()}（0 は無制限）")
```
