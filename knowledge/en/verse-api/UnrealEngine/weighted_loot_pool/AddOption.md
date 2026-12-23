# weighted_loot_pool.AddOption

> Summary: Adds `Option` after this pool's existing entries.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Adds `Option` after this pool's existing entries.
AddOption<public>(Option:weighted_loot_entry)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- v44.00: `AddOption a to a pool with Rolls 4 (the same entry twice)` → `options=2 select=n=4 a=4 b=0`

## Example
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Add(Pool:weighted_loot_pool, Entry:weighted_loot_entry)<transacts>:void =
    Pool.AddOption(Entry)
```
