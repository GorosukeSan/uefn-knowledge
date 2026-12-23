# health_adjustment_modifier.Evaluate

> 要約: 増減の値（health_adjustment_entry）を変えて返す。基底クラスはそのまま返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 宣言
```verse
Evaluate<override>(InValue:health_adjustment_entry)<reads>:health_adjustment_entry = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `基底 / 2 倍 / 0.5 倍の modifier で HealthDelta 7 を Evaluate` → `base=7.000000 x2=14.000000 x0.5=3.500000`

## 例
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

evaluate_example := class(health_adjustment_modifier):
    # ダメージ・回復量を半分にして返す
    Evaluate<override>(InValue:health_adjustment_entry)<reads>:health_adjustment_entry =
        health_adjustment_entry{HealthDelta := InValue.HealthDelta * 0.5, Categories := InValue.Categories}
```
