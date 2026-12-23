# basic_lootable_component.AddLootPool

> Summary: Adds `Pool` after this component's existing loot pools. A pool that is added more than once is queried once for each time it was added.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Adds `Pool` after this component's existing loot pools.
# A pool that is added more than once is queried once for each time it was added.
AddLootPool<public>(Pool:loot_pool)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SelectLoot after adding a pool that yields a twice and a pool that yields b once` → `pools=2 select=n=3 a=2 b=1`

## Example
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Fill(Chest:basic_lootable_component, Pool:loot_pool)<transacts>:void =
    Chest.AddLootPool(Pool)
```
