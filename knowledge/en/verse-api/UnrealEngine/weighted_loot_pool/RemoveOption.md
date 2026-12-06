# weighted_loot_pool.RemoveOption

> Summary: Removes the first instance of `Option` from this pool's entries. Fails if `Option` is not one of this pool's entries.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/LootPools`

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
