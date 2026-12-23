# loot_roll_calculator_fixed.GetRollCount

> Summary: Returns `Rolls`, ignoring `Context`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
# Returns `Rolls`, ignoring `Context`.
GetRollCount<override><final>(Context:loot_context)<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetRollCount with the default / Rolls 3` → `default=1 3=3`

## Example
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Count(Calc:loot_roll_calculator_fixed, Context:loot_context)<transacts>:int =
    Calc.GetRollCount(Context)
```
