# weighted_loot_pool.GetOptions

> Summary: Returns this pool's entries, in the order `SelectLoot` considers them.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Returns this pool's entries, in the order `SelectLoot` considers them.
GetOptions<public>()<reads>:[]weighted_loot_entry = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- v44.00: `When empty / after adding a and b` → `empty=0 two=2 firstIsA=t`

## Example
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

EntryCount(Pool:weighted_loot_pool)<reads>:int =
    Pool.GetOptions().Length
```
