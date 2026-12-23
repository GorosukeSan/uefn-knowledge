# fuel_pump_device.Reset

> 要約: 燃料の在庫を*Fuel Capacity*の値に戻す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Resets fuel stock to *Fuel Capacity* value.
(/Fortnite.com/Devices/fuel_pump_device:)Reset<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 燃料の在庫を*Fuel Capacity*の値に戻す。
reset_example := class(creative_device):
    @editable
    Target:fuel_pump_device = fuel_pump_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Reset()
```
