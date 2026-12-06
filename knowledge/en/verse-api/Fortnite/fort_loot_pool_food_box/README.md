# fort_loot_pool_food_box

> Summary: Rolls the loot of a Fortnite food box.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/LootPools`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Rolls the loot of a Fortnite food box.
fort_loot_pool_food_box<public> := class<concrete><final>(loot_pool):
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands
