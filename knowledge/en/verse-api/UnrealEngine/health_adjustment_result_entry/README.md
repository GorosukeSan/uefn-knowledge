# health_adjustment_result_entry

> Summary: A slice of an adjustment as applied to one pool. Categories carries the entry's direction - damage_tag when the pool was damaged, healing_tag when it was healed - alongside the adjustment's tags.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/HealthPipeline`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# A slice of an adjustment as applied to one pool.
# Categories carries the entry's direction - damage_tag when the pool was damaged,
# healing_tag when it was healed - alongside the adjustment's tags.
health_adjustment_result_entry<native><public> := class<final><concrete>:
    var HealthDelta<native><public>:float = external {}

    var PoolTag<native><public>:?health_pool_tag = external {}

    var Categories<native><public>:[]tag = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `HealthDelta` | `var HealthDelta<native><public>:float = external {}` |  |
| `PoolTag` | `var PoolTag<native><public>:?health_pool_tag = external {}` |  |
| `Categories` | `var Categories<native><public>:[]tag = external {}` |  |

## Notes
- Experimental (`@experimental`) feature.
