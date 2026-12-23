# health_adjustment_modifier.PreEvaluate

> 要約: 評価の前に Context / Target / Pool を設定する（派生クラスの Evaluate から読める）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 宣言
```verse
PreEvaluate<public>(InContext:?health_adjustment_context, InTarget:?entity, InPool:?health_pool_entry)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `PreEvaluate の前後で Context / Target / Pool が入っているか` → `before: ctx=none target=none pool=none | afterPre: ctx=set target=set pool=set | afterPre(false): ctx=none target=none pool=none`

## 注意点
- PreEvaluate が失敗（false）のときは、Context / Target / Pool は空のまま。

## 例
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

preevaluate_example := class(health_adjustment_modifier):
    # 評価の前に、対象のエンティティを覚えておく
    PreEvaluate<override>(InContext:?health_adjustment_context, InTarget:?entity, InPool:?health_pool_entry)<transacts>:void =
        (super:)PreEvaluate(InContext, InTarget, InPool)
        Print("evaluating")
```
