# health_adjustment_modifier.Evaluate

> Summary: health_adjustment_modifier.Evaluate
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/HealthPipeline`

## Declaration
```verse
Evaluate<override>(InValue:health_adjustment_entry)<reads>:health_adjustment_entry = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Overriding base functions

## Behavior in the editor
- v44.00: `Evaluate HealthDelta 7 with the base / 2x / 0.5x modifiers` → `base=7.000000 x2=14.000000 x0.5=3.500000`

## Example
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

evaluate_example := class(health_adjustment_modifier):
    # Return the damage or healing amount halved
    Evaluate<override>(InValue:health_adjustment_entry)<reads>:health_adjustment_entry =
        health_adjustment_entry{HealthDelta := InValue.HealthDelta * 0.5, Categories := InValue.Categories}
```
