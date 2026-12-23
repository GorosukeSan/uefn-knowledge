# switch_device.CheckState

> 要約: 今の状態に応じて IfOnWhenCheckedEvent か IfOffWhenCheckedEvent を出す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Checks the device state with `Agent` acting as the instigator of the action.
CheckState<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `オンで CheckState(P)、オフで CheckState(P) → (IfOn 回数, IfOff 回数)` → `on:(1,0) off:(1,1)`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

checkstate_example := class(creative_device):
    @editable
    Device:switch_device = switch_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Device.IfOnWhenCheckedEvent.Subscribe(OnOn)
        Device.CheckState(Agent)

    OnOn():void =
        Print("オンだった")
```
