# health_adjustment_entry

> Summary: The health delta to apply plus categories describing the adjustment.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/HealthPipeline`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# The health delta to apply plus categories describing the adjustment.
health_adjustment_entry<native><public> := class<final><concrete><reads>:
    HealthDelta<native><public>:float = external {}

    Categories<native><public>:[]tag = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `HealthDelta` | `HealthDelta<native><public>:float = external {}` |  |
| `Categories` | `Categories<native><public>:[]tag = external {}` |  |

## Notes
- Experimental (`@experimental`) feature.
