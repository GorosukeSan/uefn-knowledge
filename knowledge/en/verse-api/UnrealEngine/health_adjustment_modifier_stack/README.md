# health_adjustment_modifier_stack
> Summary: Holds [health_adjustment_modifier](../health_adjustment_modifier/README.md)s in order. `DamageModifiers` of a `health_component` or pool has this type.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/HealthPipeline`

## When to use it
You rarely create one. Add to the existing `DamageModifiers` or `HealingModifiers` with `AddModifier`, keep the returned `cancelable` and `Cancel` it when the effect ends.

Modifiers run in the order you added them, each taking the result of the one before. Stacking ×2 and ×3 turned 10 into 60, and cancelling the ×2 left 30 (v44.00).

Order matters when you mix multipliers with fixed amounts. Starting from 40, "half" then "minus 5" gives 15; the other way round gives 17.5. You cannot choose a position, so if you add modifiers again whenever equipment changes, always add them in the same order.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# An ordered stack of health adjustment modifiers.
# Itself a modifier, so stacks nest; the Pre/PostEvaluate broadcasts forward evaluation state down the chain.
health_adjustment_modifier_stack<public> := class(modifier_stack(health_adjustment_entry)):
    AddModifier<override>(Modifier:modifier(health_adjustment_entry))<transacts>:cancelable = external {}

    PreEvaluate<public>(InContext:?health_adjustment_context, InTarget:?entity, InPool:?health_pool_entry)<transacts>:void = external {}

    PostEvaluate<public>()<transacts>:void = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Functions
| Function | Description |
| --- | --- |
| `AddModifier` | Adds a modifier at the end. Remove it with `Cancel` on the result. |
| `PreEvaluate` | Passes who, whom and which pool to every modifier before the calculation. |
| `PostEvaluate` | Clears those values from every modifier after the calculation. |

## Related
- [modifier](../../Verse/modifier/README.md)
