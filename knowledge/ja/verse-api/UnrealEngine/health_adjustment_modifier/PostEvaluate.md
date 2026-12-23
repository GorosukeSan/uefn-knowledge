# health_adjustment_modifier.PostEvaluate

> 要約: 評価の後の片付け。Context / Target / Pool を空にする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 宣言
```verse
PostEvaluate<public>()<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `PreEvaluate → PostEvaluate の後の Context / Target / Pool` → `afterPost: ctx=none target=none pool=none`

## 例
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

postevaluate_example := class(health_adjustment_modifier):
    PostEvaluate<override>()<transacts>:void =
        (super:)PostEvaluate()
        Print("evaluated")
```
