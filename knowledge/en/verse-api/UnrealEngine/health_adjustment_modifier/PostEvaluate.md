# health_adjustment_modifier.PostEvaluate

> Summary: health_adjustment_modifier.PostEvaluate
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/HealthPipeline`

## Declaration
```verse
PostEvaluate<public>()<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Context / Target / Pool after PreEvaluate → PostEvaluate` → `afterPost: ctx=none target=none pool=none`

## Example
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

postevaluate_example := class(health_adjustment_modifier):
    PostEvaluate<override>()<transacts>:void =
        (super:)PostEvaluate()
        Print("evaluated")
```
