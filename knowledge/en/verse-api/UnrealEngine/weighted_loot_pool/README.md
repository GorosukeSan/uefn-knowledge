# weighted_loot_pool

> Summary: A `loot_pool` that makes weighted random selections from its entries. Entries with higher weights are selected more often. `RollCalculator` determines how many independent selections are made in a single call to `SelectLoot`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# A `loot_pool` that makes weighted random selections from its entries.
# Entries with higher weights are selected more often. `RollCalculator` determines how many independent selections are made in a single call to `SelectLoot`.
weighted_loot_pool<public> := class<concrete>(loot_pool):
    @editable
    # Determines how many independent selections are made from the entries in a single call to `SelectLoot`. Defaults to a fixed count of `1`.
    RollCalculator<public>:loot_roll_calculator = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Returns this pool's entries, in the order `SelectLoot` considers them.
    GetOptions<public>()<reads>:[]weighted_loot_entry = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Adds `Option` after this pool's existing entries.
    AddOption<public>(Option:weighted_loot_entry)<transacts>:void = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Removes the first instance of `Option` from this pool's entries.
    # Fails if `Option` is not one of this pool's entries.
    RemoveOption<public>(Option:weighted_loot_entry)<transacts><decides>:void = external {}

    # Makes weighted random samples from the entries returned by `GetOptions` and returns the combined loot.
    # Stops early if no entry has both a positive weight and selections remaining. A selected entry whose `GetEntryValue` fails adds no loot but still uses up a selection.
    # To change how entries are weighted, use a custom `loot_weight_calculator`.
    # Fails if `GetOptions` returns no entries.
    SelectLoot<override><final>(Context:loot_context)<transacts><decides>:[]entity = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `RollCalculator` `@editable` | `RollCalculator<public>:loot_roll_calculator = external {}` | Determines how many independent selections are made from the entries in a single call to `SelectLoot`. Defaults to a fixed count of `1`. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetOptions](GetOptions.md) | Returns this pool's entries, in the order `SelectLoot` considers them. |
| [AddOption](AddOption.md) | Adds `Option` after this pool's existing entries. |
| [RemoveOption](RemoveOption.md) | Removes the first instance of `Option` from this pool's entries. Fails if `Option` is not one of this pool's entries. |
| [SelectLoot](SelectLoot.md) | Makes weighted random samples from the entries returned by `GetOptions` and returns the combined loot. Stops early if no |

## Notes
- Experimental (`@experimental`) feature.
