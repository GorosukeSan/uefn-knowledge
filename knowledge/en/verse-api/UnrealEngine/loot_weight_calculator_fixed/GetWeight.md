# loot_weight_calculator_fixed.GetWeight

> Summary: Returns `Weight`, ignoring `Context`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
# Returns `Weight`, ignoring `Context`.
GetWeight<override><final>(Context:loot_context)<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- v44.00: `GetWeight with the default / Weight 2.5 / Weight 0` → `default=1.000000 2.5=2.500000 0=0.000000`

## Example
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Weight(Calc:loot_weight_calculator_fixed, Context:loot_context)<transacts>:float =
    Calc.GetWeight(Context)
```
