# health_adjustment_result

> Summary: The outcome of a processed health adjustment event.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/HealthPipeline`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# The outcome of a processed health adjustment event.
health_adjustment_result<native><public> := class<final><concrete>:
    var Results<native><public>:[]health_adjustment_result_entry = external {}

    var Excess<native><public>:[]health_adjustment_entry = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Results` | `var Results<native><public>:[]health_adjustment_result_entry = external {}` |  |
| `Excess` | `var Excess<native><public>:[]health_adjustment_entry = external {}` |  |

## Notes
- Experimental (`@experimental`) feature.
