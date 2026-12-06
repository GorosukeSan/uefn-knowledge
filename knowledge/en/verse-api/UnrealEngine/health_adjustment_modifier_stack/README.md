# health_adjustment_modifier_stack

> Summary: An ordered stack of health adjustment modifiers. Itself a modifier, so stacks nest; the Pre/PostEvaluate broadcasts forward evaluation state down the chain.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/HealthPipeline`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# An ordered stack of health adjustment modifiers.
# Itself a modifier, so stacks nest; the Pre/PostEvaluate broadcasts forward evaluation state down the chain.
health_adjustment_modifier_stack<public> := class(modifier_stack(health_adjustment_entry)):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Functions
| Function | Description (digest) |
| --- | --- |
| [AddModifier](AddModifier.md) |  |
| [PreEvaluate](PreEvaluate.md) |  |
| [PostEvaluate](PostEvaluate.md) |  |

## Notes
- Experimental (`@experimental`) feature.
