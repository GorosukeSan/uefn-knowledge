# health_adjustment_modifier_stack.PostEvaluate

> 要約: 積んだ modifier の評価後の片付け。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 宣言
```verse
PostEvaluate<public>()<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `stack.PreEvaluate → PostEvaluate の後の、積んだ modifier の Context / Target / Pool` → `modAfterStackPost: ctx=none target=none pool=none`

## 例
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Finish(Stack:health_adjustment_modifier_stack)<transacts>:void =
    Stack.PostEvaluate()
```
