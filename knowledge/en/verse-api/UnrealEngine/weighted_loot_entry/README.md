# weighted_loot_entry

> Summary: A single option in a `weighted_loot_pool`. Holds a selection weight and an optional limit on how many times the entry can be selected in a single call to `SelectLoot`. Concrete subclasses define the loot that is returned when the entry is selected.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# A single option in a `weighted_loot_pool`.
# Holds a selection weight and an optional limit on how many times the entry can be selected in a single call to `SelectLoot`.
# Concrete subclasses define the loot that is returned when the entry is selected.
weighted_loot_entry<public> := class<abstract><unique>:
    @editable
    # Calculates how likely this entry is to be selected, relative to the other entries in the pool.
    # A higher weight makes this entry more likely to be selected. Defaults to a fixed weight of `1.0`.
    WeightCalculator<public>:loot_weight_calculator = external {}

    @editable_number(int) {MinValue := option {0}}
    # The maximum number of times this entry can be selected in a single call to the owning pool's `SelectLoot`.
    # A value of `false` is unlimited. A value of `0` means this entry is never selected.
    MaxSelectionCount<public>:?type {_X:int where 0 <= _X} = external {}

    # Selects this entry and returns its loot, counting the selection against `MaxSelectionCount`.
    # Fails if this entry has no selections remaining. `GetEntryValue` failing returns an empty array.
    SelectAndDecrementCount<final><public>(Context:loot_context)<transacts><decides>:[]entity = external {}

    # Instantiates and returns a set of entities when this entry is selected. Override per new entry type.
    # Fails if no loot can be produced.
    GetEntryValue<protected>(Context:loot_context)<transacts><decides>:[]entity
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `WeightCalculator` `@editable` | `WeightCalculator<public>:loot_weight_calculator = external {}` | Calculates how likely this entry is to be selected, relative to the other entries in the pool. A higher weight makes this entry more likely to be selected. Defa |
| `MaxSelectionCount` `@editable` | `MaxSelectionCount<public>:?type {_X:int where 0 <= _X} = external {}` | The maximum number of times this entry can be selected in a single call to the owning pool's `SelectLoot`. A value of `false` is unlimited. A value of `0` means |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SelectAndDecrementCount](SelectAndDecrementCount.md) | Selects this entry and returns its loot, counting the selection against `MaxSelectionCount`. Fails if this entry has no |
| [GetEntryValue](GetEntryValue.md) | Instantiates and returns a set of entities when this entry is selected. Override per new entry type. Fails if no loot ca |

## Notes
- Experimental (`@experimental`) feature.
