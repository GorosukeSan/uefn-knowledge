# loot_roll_calculator.GetRollCount

> Summary: Returns the number of selections to make for `Context`. A value of `0` or less results in no selections.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/LootPools`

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
