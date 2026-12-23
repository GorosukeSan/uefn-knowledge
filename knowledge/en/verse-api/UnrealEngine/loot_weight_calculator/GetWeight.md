# loot_weight_calculator.GetWeight

> Summary: Returns the selection weight of the owning entry for `Context`, evaluated once per call to SelectLoot. Entries with a weight of `0.0` or less are never selected. An eligible entry with a weight of `Inf` is always selected. If several entries have a weight of `Inf`, the first one returned by `GetOptions` is selected.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
# Returns the selection weight of the owning entry for `Context`, evaluated once per call to SelectLoot.
# Entries with a weight of `0.0` or less are never selected.
# An eligible entry with a weight of `Inf` is always selected. If several entries have a weight of `Inf`, the first one returned by `GetOptions` is selected.
GetWeight<public>(Context:loot_context)<transacts>:float
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Derived class whose GetWeight returns 3.0` → `custom=3.000000`

## Notes
- According to the official docs, the default of `weighted_loot_entry.WeightCalculator` is `loot_weight_calculator_fixed{Weight := 1.0}`. Entries with weight 0.0 or less are not chosen, and `Inf` is always chosen (every time if there is no `MaxSelectionCount`). Entries whose `MaxSelectionCount` is 0 are not chosen either (not tested in the editor).

## Example
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

getweight_example := class(loot_weight_calculator):
    # インスティゲーターがいるときだけ重くする
    GetWeight<override>(Context:loot_context)<transacts>:float =
        if (Context.Instigator?):
            2.0
        else:
            1.0
```
