# health_component.GetHealthPool

> Summary: The first pool whose identity Tag is an instance of PoolTag; fails when none match.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/HealthPipeline`

## Declaration
```verse
# The first pool whose identity Tag is an instance of PoolTag; fails
# when none match.
GetHealthPool<public>(PoolTag:castable_subtype(health_pool_tag))<decides><reads>:health_pool_entry = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Add a pool of p35_pool_tag and GetHealthPool[p35_pool_tag] / [a different tag] / [health_pool_tag]` → `byTag=40.000000/80.000000 otherTag=fail baseTag=found`

## Example
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Current(Health:health_component)<reads>:float =
    # 型（または子クラス）が一致するプールを探す
    if (Pool := Health.GetHealthPool[health_pool_tag]):
        Pool.CurrentValue
    else:
        0.0
```
