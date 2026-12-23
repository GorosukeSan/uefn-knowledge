# weighted_loot_entry_item

> Summary: A `weighted_loot_entry` that returns a new instance of `EntityType` when selected.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/LootPools`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `EntityType` `@editable` | `EntityType<public>:castable_concrete_subtype(entity) = external {}` | The type of `entity` to instantiate when this entry is selected. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetEntryValue](GetEntryValue.md) | Returns an array containing one new instance of `EntityType`, constructed with default values. |

## Notes
- Experimental (`@experimental`) feature.
