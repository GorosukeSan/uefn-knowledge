# health_adjustment_modifier

> Summary: Modifiers evaluate individual adjustment entries: real entry in, modified entry out (health_adjustment_entry is <reads>-constructible, so a <reads> body can build the modified entry). Evaluation state (Context/Target/Pool) is delivered through vars at the time of adjustment evaluation.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/HealthPipeline`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Modifiers evaluate individual adjustment entries: real entry in, modified entry out
# (health_adjustment_entry is <reads>-constructible, so a <reads> body can build the modified entry).
# Evaluation state (Context/Target/Pool) is delivered through vars at the time of adjustment evaluation.
health_adjustment_modifier<public> := class(modifier(health_adjustment_entry)):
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
