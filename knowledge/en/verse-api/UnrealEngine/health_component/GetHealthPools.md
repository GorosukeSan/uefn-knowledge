# health_component.GetHealthPools

> Summary: The health pools, in adjustment-application order.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/HealthPipeline`

## Declaration
```verse
# The health pools, in adjustment-application order.
GetHealthPools<public>()<reads>:[]health_pool_entry = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- v44.00: `A freshly attached health_component, and the number from GetHealthPools after AddHealthPool` → `fresh=0 afterAdd=1`

## Example
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Total(Health:health_component)<transacts>:float =
    var Sum:float = 0.0
    for (Pool : Health.GetHealthPools()):
        set Sum += Pool.CurrentValue
    Sum
```
