# slider_regular.SetValue

> 要約: スライダーの値。最小・最大・刻みの範囲外を入れたときの扱いを確認。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI`

## 宣言
```verse
# Sets the value of the slider, will clamp the value to be within the sliders minimum and maximum value.
SetValue<native><public>(InValue:float):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `slider_regular（画面に足さない）: 0〜10・刻み 2 で SetValue(5) / SetValue(50)` → `min=0.000000 max=10.000000 step=2.000000 set5=5.000000 set50=10.000000`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/Colors }
using { /UnrealEngine.com/Temporary/Diagnostics }

setvalue_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Slider := slider_regular{DefaultMinValue := 0.0, DefaultMaxValue := 10.0, DefaultStepSize := 1.0}
        Slider.SetValue(5.0)
        Print("現在値 {Slider.GetValue()}")
```
