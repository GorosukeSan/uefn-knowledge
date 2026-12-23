# weighted_loot_pool.RemoveOption

> Summary: Removes the first instance of `Option` from this pool's entries. Fails if `Option` is not one of this pool's entries.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Removes the first instance of `Option` from this pool's entries.
# Fails if `Option` is not one of this pool's entries.
RemoveOption<public>(Option:weighted_loot_entry)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Add a and b, RemoveOption a → RemoveOption a again → SelectLoot with Rolls 3` → `remove=ok again=fail left=1 select=n=3 a=0 b=3`

## Notes
- Note: the official docs (https://dev.epicgames.com/documentation/fortnite/loot-pools-api ) list this function with the name and argument `RemoveLootPool(Pool:loot_pool)`, and the description says it removes `Option`. This looks like a mix-up of the name and argument name. In the digest and editor records it is `RemoveOption(Option:weighted_loot_entry)`. Treat the digest and editor records as correct. There is no page "weighted_loot_pool.RemoveLootPool" (`basic_lootable_component.RemoveLootPool` is a different thing).

## Example
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Remove(Pool:weighted_loot_pool, Entry:weighted_loot_entry)<transacts>:void =
    if (Pool.RemoveOption[Entry]):
        Print("entry removed")
```
