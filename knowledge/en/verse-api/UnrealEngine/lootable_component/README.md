# lootable_component

> Summary: A component for entities that can return loot on request.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# A component for entities that can return loot on request.
lootable_component<public> := class<final_super><abstract>(component):
    # Returns loot entities, as determined by `Instigator`.
    # Fails if a loot selection cannot be made.
    SelectLoot<public>(Instigator:?entity)<transacts><decides>:[]entity
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Functions
| Function | Description (digest) |
| --- | --- |
| [SelectLoot](SelectLoot.md) | Returns loot entities, as determined by `Instigator`. Fails if a loot selection cannot be made. |

## Notes
- Experimental (`@experimental`) feature.
