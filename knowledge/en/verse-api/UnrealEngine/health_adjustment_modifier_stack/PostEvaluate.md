# health_adjustment_modifier_stack.PostEvaluate

> Summary: health_adjustment_modifier_stack.PostEvaluate
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/HealthPipeline`

## Declaration
```verse
PostEvaluate<public>()<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `Context / Target / Pool of the stacked modifiers after stack.PreEvaluate → PostEvaluate` → `modAfterStackPost: ctx=none target=none pool=none`

## Example
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Finish(Stack:health_adjustment_modifier_stack)<transacts>:void =
    Stack.PostEvaluate()
```
