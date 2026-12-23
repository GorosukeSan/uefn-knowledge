# slider_regular.GetStepSize

> 要約: 値を調整する刻み幅を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI`

## 宣言
```verse
# Gets the amount to adjust the value by.
GetStepSize<native><public>():float
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `DefaultStepSize := 0.25` → `step=0.250000`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/Colors }
using { /UnrealEngine.com/Temporary/Diagnostics }

getstepsize_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Slider := slider_regular{DefaultMinValue := 0.0, DefaultMaxValue := 10.0, DefaultStepSize := 1.0}
        Print("刻み幅 {Slider.GetStepSize()}")
```
