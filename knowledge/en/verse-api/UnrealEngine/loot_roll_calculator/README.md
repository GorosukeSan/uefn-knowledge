# loot_roll_calculator

> Summary: Calculates how many selections a `weighted_loot_pool` makes in a single call to `SelectLoot`. Override `GetRollCount` in a subclass to vary the number of selections based on the `loot_context`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Calculates how many selections a `weighted_loot_pool` makes in a single call to `SelectLoot`.
# Override `GetRollCount` in a subclass to vary the number of selections based on the `loot_context`.
loot_roll_calculator<public> := class<abstract>:
    # Returns the number of selections to make for `Context`.
    # A value of `0` or less results in no selections.
    GetRollCount<public>(Context:loot_context)<transacts>:int
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetRollCount](GetRollCount.md) | Returns the number of selections to make for `Context`. A value of `0` or less results in no selections. |

## Notes
- Experimental (`@experimental`) feature.
