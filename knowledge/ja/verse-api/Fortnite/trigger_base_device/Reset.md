# trigger_base_device.Reset

> 要約: このデバイスが作動した回数をリセットする。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Resets the number of times this device has been activated. This will set `GetTriggerCountRemaining` back to `0`
(/Fortnite.com/Devices/trigger_base_device:)Reset<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、Reset 後の残り回数と、その後の Trigger でイベントが出る）: `SetMaxTriggerCount(2) → Trigger ×3（発動数を数える）→ Reset → 残り → 0 に戻す` → `max0=0 remain0=0 | max2=2 remain=2 | after1=1 | after3=0 events=2 | afterReset=2 eventsAfterResetTrigger=3`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

reset_example := class(creative_device):
    @editable
    Device:trigger_device = trigger_device{}

    OnBegin<override>()<suspends>:void =
        # 作動した回数をリセットする。
        Device.Reset()
```
