# weighted_loot_entry_pool

> Summary: An option that, when selected, draws again from another pool inside it.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/LootPools`

## When to use it
Use it for two-step draws, such as choosing a rarity first and then a weapon within it. The first step deals only with odds and the second only with contents, so adding a weapon does not change the overall odds.

```verse
Weapons := weighted_loot_pool{}
Weapons.AddOption(weighted_loot_entry_item{EntityType := assault_rifle_template})
Weapons.AddOption(weighted_loot_entry_item{EntityType := shotgun_template})

Chest := weighted_loot_pool{}
Chest.AddOption(weighted_loot_entry_item:
    EntityType := pistol_template
    WeightCalculator := loot_weight_calculator_fixed{Weight := 9.0}
)
Chest.AddOption(weighted_loot_entry_pool{Pool := Weapons})
```

`Pool` defaults to an empty pool, so if you forget to set it, nothing comes out when it is selected, and the draw is still used up (v44.00).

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
| Field | Type | Description |
| --- | --- | --- |
| `Pool` | `loot_pool` | The pool to draw from when selected. |

## Functions
| Function | Description |
| --- | --- |
| `GetEntryValue` | Returns the result of the inner pool. Fails if the inner pool fails. |

## Related
- [weighted_loot_entry (weight and limit)](../weighted_loot_entry/README.md)
