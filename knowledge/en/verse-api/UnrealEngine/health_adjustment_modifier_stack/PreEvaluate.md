# health_adjustment_modifier_stack.PreEvaluate

> Summary: health_adjustment_modifier_stack.PreEvaluate
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/HealthPipeline`

## Declaration
```verse
PreEvaluate<public>(InContext:?health_adjustment_context, InTarget:?entity, InPool:?health_pool_entry)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Context / Target / Pool of the modifiers stacked in a stack, after stack.PreEvaluate` → `modAfterStackPre: ctx=set target=set pool=set`

## Example
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Prepare(Stack:health_adjustment_modifier_stack, Target:entity)<transacts>:void =
    Stack.PreEvaluate(false, option{Target}, false)
```
