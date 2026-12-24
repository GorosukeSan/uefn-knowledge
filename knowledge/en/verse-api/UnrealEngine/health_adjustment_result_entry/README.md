# health_adjustment_result_entry
> Summary: What took effect on one pool. [health_adjustment_result](../health_adjustment_result/README.md) holds one or more of these in `Results`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/HealthPipeline`

## When to use it
Look at `PoolTag` when losing shield and losing health should sound different.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/Simulation }

# The tag on the shield pool
shield_tag := class(health_pool_tag){}

# Receives OnDamaged of a health_component. Skips damage reduced to 0
OnDamaged(Result:health_adjustment_result):void =
    for:
        Part : Result.Results
        Part.HealthDelta > 0.0
        shield_tag[Part.PoolTag?]
    do:
        Print("Shield damaged")
```

`Categories` contains the tags from the sender plus `damage_tag` or `healing_tag`. If something such as a negative multiplier reversed the direction, the tag shows what really happened.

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
| Field | Type | Description |
| --- | --- | --- |
| `HealthDelta` | `float` | Amount applied to this pool. |
| `PoolTag` | `?health_pool_tag` | Tag of the pool. |
| `Categories` | `[]tag` | Tags for the kind, and whether it was damage or healing. |
