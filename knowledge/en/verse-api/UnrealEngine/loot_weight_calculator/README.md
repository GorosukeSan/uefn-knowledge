# loot_weight_calculator

> Summary: Calculates the selection weight of a `weighted_loot_entry`. Override `GetWeight` in a subclass to vary an entry's weight based on the `loot_context`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Calculates the selection weight of a `weighted_loot_entry`.
# Override `GetWeight` in a subclass to vary an entry's weight based on the `loot_context`.
loot_weight_calculator<public> := class<abstract>:
    # Returns the selection weight of the owning entry for `Context`, evaluated once per call to SelectLoot.
    # Entries with a weight of `0.0` or less are never selected.
    # An eligible entry with a weight of `Inf` is always selected. If several entries have a weight of `Inf`, the first one returned by `GetOptions` is selected.
    GetWeight<public>(Context:loot_context)<transacts>:float
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetWeight](GetWeight.md) | Returns the selection weight of the owning entry for `Context`, evaluated once per call to SelectLoot. Entries with a we |

## Notes
- Experimental (`@experimental`) feature.
