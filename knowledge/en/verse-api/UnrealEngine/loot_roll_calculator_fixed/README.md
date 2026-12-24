# loot_roll_calculator_fixed

> Summary: Always draws the same number of items.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/LootPools`

## When to use it
Create a [weighted_loot_pool](../weighted_loot_pool/README.md) with `RollCalculator := loot_roll_calculator_fixed{Rolls := 3}` to draw three. Without it, one is drawn.

The number is how many times it draws, so the same item can repeat. To get three different ones, set `MaxSelectionCount` to `option{1}` on each option.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# A `loot_roll_calculator` that returns the same number of selections for every `loot_context`.
loot_roll_calculator_fixed<public> := class<final>(loot_roll_calculator):
    @editable_number(int) {MinValue := option {0}}
    # The number of selections returned by `GetRollCount`.
    Rolls<public>:type {_X:int where 0 <= _X} = external {}

    # Returns `Rolls`, ignoring `Context`.
    GetRollCount<override><final>(Context:loot_context)<transacts>:int = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Rolls` | `type {_X:int where 0 <= _X}` | How many to draw. 0 gives an empty result. |

## Functions
| Function | Description |
| --- | --- |
| `GetRollCount` | Returns `Rolls`. |
