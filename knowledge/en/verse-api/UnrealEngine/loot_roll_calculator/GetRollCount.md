# loot_roll_calculator.GetRollCount

> Summary: Returns the number of selections to make for `Context`. A value of `0` or less results in no selections.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
# Returns the number of selections to make for `Context`.
# A value of `0` or less results in no selections.
GetRollCount<public>(Context:loot_context)<transacts>:int
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `Derived class whose GetRollCount returns 2` → `custom=2`

## Notes
- According to the official docs, the default of `RollCalculator` of `weighted_loot_pool` is `loot_roll_calculator_fixed{Rolls := 1}`. The number of returns does not match the length of the returned array. A single draw may yield nothing, and a nested `loot_pool` may return several.

## Example
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

two_rolls := class(loot_roll_calculator):
    # Roll twice regardless of the situation
    GetRollCount<override>(Context:loot_context)<transacts>:int = 2
```
