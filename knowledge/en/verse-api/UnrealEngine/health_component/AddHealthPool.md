# health_component.AddHealthPool

> Summary: Appends a pool (applied after the existing pools).
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/HealthPipeline`

## Declaration
```verse
# Appends a pool (applied after the existing pools).
AddHealthPool<native_callable><public>(Pool:health_pool_entry)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddHealthPool the same pool twice, and a pool with Current 300 / Max 100 once` → `pools=3 values=50.000000/100.000000;50.000000/100.000000;300.000000/100.000000;`

## Example
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

AddShield(Health:health_component, Pool:health_pool_entry)<transacts>:void =
    Health.AddHealthPool(Pool)
```
