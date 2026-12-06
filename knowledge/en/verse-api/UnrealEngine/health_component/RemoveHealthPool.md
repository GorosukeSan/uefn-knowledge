# health_component.RemoveHealthPool

> Summary: Removes the given pool instance (health_pool_entry is unique).
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/HealthPipeline`

## Declaration
```verse
# Removes the given pool instance (health_pool_entry is unique).
RemoveHealthPool<native_callable><public>(Pool:health_pool_entry)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddHealthPool → RemoveHealthPool, again, and RemoveHealthPool of a pool that was not added` → `afterRemove=0 removeTwice/notAdded: pools=0`
