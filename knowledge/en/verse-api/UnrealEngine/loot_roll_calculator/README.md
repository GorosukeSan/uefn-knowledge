# loot_roll_calculator

> Summary: Decides how many items one draw picks. Write it in `GetRollCount` of a subclass.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/LootPools`

## When to use it
Use it to randomize the count or vary it by player. For a constant count, use [loot_roll_calculator_fixed](../loot_roll_calculator_fixed/README.md).

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/Random }

# Random, 1 to 3
random_rolls := class(loot_roll_calculator):
    GetRollCount<override>(Context:loot_context)<transacts>:int =
        GetRandomInt(1, 3)

MakePool():weighted_loot_pool =
    weighted_loot_pool{RollCalculator := random_rolls{}}
```

Set it in `RollCalculator` of a [weighted_loot_pool](../weighted_loot_pool/README.md). Returning 0 or less draws nothing and gives an empty result.

The number of draws and the number of items returned can differ, because one option may give nothing and another may give several.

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
| Function | Description |
| --- | --- |
| `GetRollCount` | Returns how many to draw. |
