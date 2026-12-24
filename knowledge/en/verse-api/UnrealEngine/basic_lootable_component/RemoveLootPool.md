# basic_lootable_component.RemoveLootPool

> Summary: Removes the first occurrence of `Pool` from this component's loot pools. Fails if `Pool` is not one of this component's loot pools.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Removes the first occurrence of `Pool` from this component's loot pools.
# Fails if `Pool` is not one of this component's loot pools.
RemoveLootPool<public>(Pool:loot_pool)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- v44.00: `Add a pool for a and a pool for b, remove a → remove it again → SelectLoot` → `remove=ok again=fail left=1 select=n=1 a=0 b=1`

## Example
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Empty(Chest:basic_lootable_component, Pool:loot_pool)<transacts>:void =
    # Removing a pool that is not registered fails
    if (Chest.RemoveLootPool[Pool]):
        Print("pool removed")
```
