# health_adjustment_modifier

> Summary: Modifiers evaluate individual adjustment entries: real entry in, modified entry out (health_adjustment_entry is <reads>-constructible, so a <reads> body can build the modified entry). Evaluation state (Context/Target/Pool) is delivered through vars at the time of adjustment evaluation.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/HealthPipeline`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Modifiers evaluate individual adjustment entries: real entry in, modified entry out
# (health_adjustment_entry is <reads>-constructible, so a <reads> body can build the modified entry).
# Evaluation state (Context/Target/Pool) is delivered through vars at the time of adjustment evaluation.
health_adjustment_modifier<public> := class(modifier(health_adjustment_entry)):
    var Context<protected>:?health_adjustment_context = external {}

    var Target<protected>:?entity = external {}

    var Pool<protected>:?health_pool_entry = external {}

    PreEvaluate<public>(InContext:?health_adjustment_context, InTarget:?entity, InPool:?health_pool_entry)<transacts>:void = external {}

    PostEvaluate<public>()<transacts>:void = external {}

    Evaluate<override>(InValue:health_adjustment_entry)<reads>:health_adjustment_entry = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Context` | `var Context<protected>:?health_adjustment_context = external {}` |  |
| `Target` | `var Target<protected>:?entity = external {}` |  |
| `Pool` | `var Pool<protected>:?health_pool_entry = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [PreEvaluate](PreEvaluate.md) |  |
| [PostEvaluate](PostEvaluate.md) |  |
| [Evaluate](Evaluate.md) |  |

## Notes
- Experimental (`@experimental`) feature.
