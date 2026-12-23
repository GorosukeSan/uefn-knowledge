# health_pool_entry.CanProcessAdjustment

> Summary: Gates whether this pool processes an adjustment entry; the default processes everything - override for pool-specific rules (e.g. shields refuse Penetrating entries).
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/HealthPipeline`

## Declaration
```verse
# Gates whether this pool processes an adjustment entry; the default
# processes everything - override for pool-specific rules (e.g. shields
# refuse Penetrating entries).
CanProcessAdjustment<public>(Adjustment:health_adjustment_entry)<decides><reads>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `CanProcessAdjustment with pools of 50/100 and 0/100 (+10 / -10 / with a category)` → `delta10=ok delta-10=ok emptyPool=ok withCategory=ok`

## Example
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Accepts(Pool:health_pool_entry, Adjustment:health_adjustment_entry)<reads>:logic =
    if (Pool.CanProcessAdjustment[Adjustment]):
        true
    else:
        false
```
