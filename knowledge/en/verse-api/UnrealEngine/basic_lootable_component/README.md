# basic_lootable_component

> Summary: A `lootable_component` that contains loot pools and a selection mechanism that calls into each of them once.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# A `lootable_component` that contains loot pools and a selection mechanism that calls into each of them once.
basic_lootable_component<public> := class(lootable_component):
    @available {MinUploadedAtFNVersion := 4400}
    # Returns this component's loot pools, in the order `SelectLoot` queries them.
    GetLootPools<public>()<reads>:[]loot_pool = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Adds `Pool` after this component's existing loot pools.
    # A pool that is added more than once is queried once for each time it was added.
    AddLootPool<public>(Pool:loot_pool)<transacts>:void = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Removes the first occurrence of `Pool` from this component's loot pools.
    # Fails if `Pool` is not one of this component's loot pools.
    RemoveLootPool<public>(Pool:loot_pool)<transacts><decides>:void = external {}

    # Calls `SelectLoot` on each pool returned by `GetLootPools` and returns an array combining all of the results.
    SelectLoot<override>(Instigator:?entity)<transacts><decides>:[]entity = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetLootPools](GetLootPools.md) | Returns this component's loot pools, in the order `SelectLoot` queries them. |
| [AddLootPool](AddLootPool.md) | Adds `Pool` after this component's existing loot pools. A pool that is added more than once is queried once for each tim |
| [RemoveLootPool](RemoveLootPool.md) | Removes the first occurrence of `Pool` from this component's loot pools. Fails if `Pool` is not one of this component's |
| [SelectLoot](SelectLoot.md) | Calls `SelectLoot` on each pool returned by `GetLootPools` and returns an array combining all of the results. |

## Notes
- Experimental (`@experimental`) feature.
