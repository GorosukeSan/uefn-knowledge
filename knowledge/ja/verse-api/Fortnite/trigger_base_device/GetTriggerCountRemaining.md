# trigger_base_device.GetTriggerCountRemaining

> 要約: `GetMaxTriggerCount` に達するまでに、あと何回トリガーできるかを返す。`GetMaxTriggerCount` が無制限なら `0` を返す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the number of times that this device can still be triggered before hitting `GetMaxTriggerCount`.
# Returns `0` if `GetMaxTriggerCount` is unlimited.
GetTriggerCountRemaining<public>()<transacts>:int = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 確認済み（v44.00 実機、SetMaxTriggerCount 後の読み返しと、Trigger のイベント数）: `SetMaxTriggerCount(2) → Trigger ×3（発動数を数える）→ Reset → 残り → 0 に戻す` → `max0=0 remain0=0 | max2=2 remain=2 | after1=1 | after3=0 events=2 | afterReset=2 eventsAfterResetTrigger=3`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

gettriggercountremaining_example := class(creative_device):
    @editable
    Device:trigger_device = trigger_device{}

    OnBegin<override>()<suspends>:void =
        Print("残りのトリガー回数 {Device.GetTriggerCountRemaining()}")
```
