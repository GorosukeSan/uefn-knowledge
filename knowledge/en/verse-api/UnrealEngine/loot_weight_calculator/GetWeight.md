# loot_weight_calculator.GetWeight

> Summary: Returns the selection weight of the owning entry for `Context`, evaluated once per call to SelectLoot. Entries with a weight of `0.0` or less are never selected. An eligible entry with a weight of `Inf` is always selected. If several entries have a weight of `Inf`, the first one returned by `GetOptions` is selected.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
# Returns the selection weight of the owning entry for `Context`, evaluated once per call to SelectLoot.
# Entries with a weight of `0.0` or less are never selected.
# An eligible entry with a weight of `Inf` is always selected. If several entries have a weight of `Inf`, the first one returned by `GetOptions` is selected.
GetWeight<public>(Context:loot_context)<transacts>:float
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Derived class whose GetWeight returns 3.0` → `custom=3.000000`
