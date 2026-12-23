# weighted_loot_entry_pool

> Summary: A `weighted_loot_entry` that returns the loot selected from a nested `loot_pool`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# A `weighted_loot_entry` that returns the loot selected from a nested `loot_pool`.
weighted_loot_entry_pool<public> := class<concrete>(weighted_loot_entry):
    @editable
    # The nested `loot_pool` to select from when this entry is selected. Defaults to an empty `weighted_loot_pool`.
    Pool<public>:loot_pool = external {}

    # Returns the result of `Pool.SelectLoot`.
    # Fails if `Pool.SelectLoot` fails.
    GetEntryValue<override>(Context:loot_context)<transacts><decides>:[]entity = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Pool` `@editable` | `Pool<public>:loot_pool = external {}` | The nested `loot_pool` to select from when this entry is selected. Defaults to an empty `weighted_loot_pool`. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetEntryValue](GetEntryValue.md) | Returns the result of `Pool.SelectLoot`. Fails if `Pool.SelectLoot` fails. |

## Notes
- Experimental (`@experimental`) feature.
