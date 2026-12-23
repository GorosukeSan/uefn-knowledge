# fort_loot_pool_ammo_box_rare

> Summary: Rolls the loot of a rare Fortnite ammo box, the upgraded version an ammo box can spawn as.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/LootPools`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Rolls the loot of a rare Fortnite ammo box, the upgraded version an ammo box can spawn as.
fort_loot_pool_ammo_box_rare<public> := class<concrete><final>(loot_pool):
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands
