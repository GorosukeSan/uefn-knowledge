# basic_lootable_component.GetLootPools

> Summary: Returns this component's loot pools, in the order `SelectLoot` queries them.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Returns this component's loot pools, in the order `SelectLoot` queries them.
GetLootPools<public>()<reads>:[]loot_pool = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- v44.00: `When empty / after adding one` → `empty=0 afterAdd=1 same=t`

## Example
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

PoolCount(Chest:basic_lootable_component)<reads>:int =
    Chest.GetLootPools().Length
```
