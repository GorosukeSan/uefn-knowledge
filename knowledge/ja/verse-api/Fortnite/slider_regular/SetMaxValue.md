# slider_regular.SetMaxValue

> 要約: スライダーの最大値を設定する。最大値は常に最小値以上になるよう保たれる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI`

## 宣言
```verse
# Sets the maximum value of the slider, will enforce that the sliders maximum value is always larger than or equal to the minimum value.
SetMaxValue<native><public>(InMaxValue:float):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `値 8 のときに最大を 5 に → 最小を 6（最大より上）に` → `max=5.000000 value=8.000000 | min6 min=6.000000 max=6.000000 value=8.000000`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/Colors }

setmaxvalue_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Slider := slider_regular{DefaultMinValue := 0.0, DefaultMaxValue := 10.0, DefaultStepSize := 1.0}
        Slider.SetMaxValue(20.0)
```
