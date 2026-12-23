# weighted_loot_pool.SelectLoot

> Summary: Makes weighted random samples from the entries returned by `GetOptions` and returns the combined loot. Stops early if no entry has both a positive weight and selections remaining. A selected entry whose `GetEntryValue` fails adds no loot but still uses up a selection. To change how entries are weighted, use a custom `loot_weight_calculator`. Fails if `GetOptions` returns no entries.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
# Makes weighted random samples from the entries returned by `GetOptions` and returns the combined loot.
# Stops early if no entry has both a positive weight and selections remaining. A selected entry whose `GetEntryValue` fails adds no loot but still uses up a selection.
# To change how entries are weighted, use a custom `loot_weight_calculator`.
# Fails if `GetOptions` returns no entries.
SelectLoot<override><final>(Context:loot_context)<transacts><decides>:[]entity = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SelectLoot with 6 rolls and weights a=0 / b=1, with no Options, with Rolls 0, and with the default weighted_loot_pool` → `rolls6 weightA0/B1: n=6(a=0,b=6,other=0) | noOptions: fail | rolls0: n=0(a=0,b=0,other=0) | default: fail`
- Partially verified (v44.00, in the editor): `SelectLoot 40 times with weights a=1 / b=3 (look at the bias)` → `rolls40 weightA1/B3: n=40(a=10,b=30,other=0)`

## Notes
- It fails when Options is empty and for the default weighted_loot_pool. If RollCalculator is 0 times, it succeeds and returns an empty array.

## Example
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Roll(Pool:weighted_loot_pool, Opener:entity)<transacts>:void =
    if (Loot := Pool.SelectLoot[loot_context{Instigator := option{Opener}}]):
        Print("loot: {Loot.Length}")
```
