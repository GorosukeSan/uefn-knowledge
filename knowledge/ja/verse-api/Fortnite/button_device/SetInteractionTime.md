# button_device.SetInteractionTime

> 要約: ボタンの長押し時間（秒）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the duration of the interaction required to activate this device (in seconds).
SetInteractionTime<public>(Time:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `SetInteractionTime(1.5) / SetInteractionText / SetMaxTriggerCount(3) → Get` → `time=1.500000 max=3 remaining=3`
- 確認済み（v44.00 実機、既定・代表値・負の値を読み返し）: `既定 / SetInteractionTime(2.5) / (-1.0) の後の GetInteractionTime` → `default=0.000000 set2.5=2.500000 setNeg=0.000000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# ボタンの長押し時間（秒）。
setinteractiontime_example := class(creative_device):
    @editable
    Target:button_device = button_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetInteractionTime(1.5)
```
