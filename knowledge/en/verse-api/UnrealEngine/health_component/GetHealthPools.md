# health_component.GetHealthPools

> Summary: The health pools, in adjustment-application order.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/HealthPipeline`

## Declaration
```verse
# The health pools, in adjustment-application order.
GetHealthPools<public>()<reads>:[]health_pool_entry = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `A freshly attached health_component, and the number from GetHealthPools after AddHealthPool` → `fresh=0 afterAdd=1`
