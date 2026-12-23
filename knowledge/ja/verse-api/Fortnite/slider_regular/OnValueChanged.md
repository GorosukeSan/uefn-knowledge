# slider_regular.OnValueChanged

> 要約: スライダーの値が変わったときに通知されるイベント。`widget_message` を送る。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI`

## 宣言
```verse
# Subscribable event that fires when the value of the slider has changed.
OnValueChanged<public>():listenable(widget_message) = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `画面に出したスライダーに SetValue(4) → OnValueChanged の回数` → `eventsAfterSetValue=0`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/Colors }
using { /UnrealEngine.com/Temporary/Diagnostics }

onvaluechanged_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Slider := slider_regular{DefaultMinValue := 0.0, DefaultMaxValue := 10.0, DefaultStepSize := 1.0}
        Slider.OnValueChanged().Subscribe(OnChanged)

    OnChanged(Message:widget_message):void =
        Print("スライダーの値が変わった")
```
