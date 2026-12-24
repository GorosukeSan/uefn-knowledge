# weighted_loot_entry_item

> Summary: An option meaning "this item, with this weight". It is the one you use most in a draw.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/LootPools`

## When to use it
Set `EntityType` to the prefab type you want and pass it to `AddOption` of a [weighted_loot_pool](../weighted_loot_pool/README.md).

```verse
weighted_loot_entry_item:
    EntityType := pistol_template
    WeightCalculator := loot_weight_calculator_fixed{Weight := 3.0}
    MaxSelectionCount := option{1}
```

It takes a type, so do not add `{}`. Each selection creates one new entity with default values. To change its damage or rarity, set it after you receive it, or prepare a prefab with the values already set.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# A `weighted_loot_entry` that returns a new instance of `EntityType` when selected.
weighted_loot_entry_item<public> := class<concrete>(weighted_loot_entry):
    @editable
    # The type of `entity` to instantiate when this entry is selected.
    EntityType<public>:castable_concrete_subtype(entity) = external {}

    # Returns an array containing one new instance of `EntityType`, constructed with default values.
    GetEntryValue<override>(Context:loot_context)<transacts><decides>:[]entity = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `EntityType` | `castable_concrete_subtype(entity)` | The type of item to give. |

## Functions
| Function | Description |
| --- | --- |
| `GetEntryValue` | Creates and returns one new item. Called by the pool. |

## Related
- [weighted_loot_entry (weight and limit)](../weighted_loot_entry/README.md)
