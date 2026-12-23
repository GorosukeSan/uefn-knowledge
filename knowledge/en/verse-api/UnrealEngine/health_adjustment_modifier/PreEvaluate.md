# health_adjustment_modifier.PreEvaluate

> Summary: health_adjustment_modifier.PreEvaluate
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/HealthPipeline`

## Declaration
```verse
PreEvaluate<public>(InContext:?health_adjustment_context, InTarget:?entity, InPool:?health_pool_entry)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Whether Context / Target / Pool are set before and after PreEvaluate` → `before: ctx=none target=none pool=none | afterPre: ctx=set target=set pool=set | afterPre(false): ctx=none target=none pool=none`

## Notes
- When PreEvaluate fails (false), Context / Target / Pool stay empty.

## Example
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
