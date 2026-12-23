# health_adjustment_modifier_stack.AddModifier

> Summary: health_adjustment_modifier_stack.AddModifier
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/HealthPipeline`

## Declaration
```verse
AddModifier<override>(Modifier:modifier(health_adjustment_entry))<transacts>:cancelable = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Empty stack / stack x2 and x3 / Evaluate HealthDelta 10 while cancelling one at a time` → `empty=10.000000 x2,x3=60.000000 afterCancelX2=30.000000 afterCancelAll=10.000000`

## Example
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

addmodifier_example := class(health_adjustment_modifier){}

Add(Stack:health_adjustment_modifier_stack)<transacts>:cancelable =
    # 返る cancelable で外せる
    Stack.AddModifier(addmodifier_example{})
```
