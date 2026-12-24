# weighted_loot_entry

> Summary: The base type of one option in a [weighted_loot_pool](../weighted_loot_pool/README.md). It holds the weight and a limit on how often it can come out.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/LootPools`

## When to use it
For a single kind of item, use [weighted_loot_entry_item](../weighted_loot_entry_item/README.md); to chain another draw, use [weighted_loot_entry_pool](../weighted_loot_entry_pool/README.md).

To give several things from one option, such as a sword with a shield, derive from this type and write `GetEntryValue`.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Armory }
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }

sword := class<concrete>(held_item_template){}
shield := class<concrete>(held_item_template){}

# An option that gives a sword and a shield together
sword_and_shield_entry := class(weighted_loot_entry):
    GetEntryValue<override>(Context:loot_context)<transacts><decides>:[]entity =
        array{sword{}, shield{}}

# A blank option
blank_entry := class(weighted_loot_entry):
    GetEntryValue<override>(Context:loot_context)<transacts><decides>:[]entity =
        array{}

MakePool():weighted_loot_pool =
    Pool := weighted_loot_pool{}
    Pool.AddOption(sword_and_shield_entry{})
    # Blank three times out of four
    Pool.AddOption(blank_entry{WeightCalculator := loot_weight_calculator_fixed{Weight := 3.0}})
    Pool
```

## Behavior and notes
An option with a weight of 0 or less is never selected. With `Inf` it is always selected until it reaches `MaxSelectionCount`; if several are `Inf`, the one added first wins.

If `GetEntryValue` fails, nothing comes out for that roll, but the roll is still used up. To include blanks, add an option that returns an empty array, like `blank_entry` in the example. The odds are easier to read than when you make an option fail on purpose.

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
| Field | Type | Description |
| --- | --- | --- |
| `WeightCalculator` | `loot_weight_calculator` | How likely it is. 1.0 if not set. |
| `MaxSelectionCount` | `?type {_X:int where 0 <= _X}` | Maximum selections in one `SelectLoot`. `false` means no limit; 0 means never. |

## Functions
| Function | Description |
| --- | --- |
| `SelectAndDecrementCount` | Called by the pool. Returns the contents while counting selections, and fails past the limit. |
| `GetEntryValue` | Returns what to give when selected. Write it in a subclass. |
