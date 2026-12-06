# objective_device.Destroy

> Summary: Destroys the objective item. This is done regardless of the visibility or health of the item.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Destroys the objective item. This is done regardless of the visibility or health of the item.
Destroy<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to DestroyedEvent and Destroy(P) → GetHealth` → `destroyedEvents=1 health=0.000000`
