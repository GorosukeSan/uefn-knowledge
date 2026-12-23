# loot_roll_calculator.GetRollCount

> Summary: Returns the number of selections to make for `Context`. A value of `0` or less results in no selections.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
# Returns the number of selections to make for `Context`.
# A value of `0` or less results in no selections.
GetRollCount<public>(Context:loot_context)<transacts>:int
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Derived class whose GetRollCount returns 2` → `custom=2`

## Notes
- According to the official docs, the default of `RollCalculator` of `weighted_loot_pool` is `loot_roll_calculator_fixed{Rolls := 1}` (not tested in the editor). The number of returns does not match the length of the returned array. A single draw may yield nothing, and a nested `loot_pool` may return several.

## Example
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

two_rolls := class(loot_roll_calculator):
    # 状況に関係なく 2 回引く
    GetRollCount<override>(Context:loot_context)<transacts>:int = 2
```
