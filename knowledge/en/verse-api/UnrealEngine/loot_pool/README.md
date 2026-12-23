# loot_pool

> Summary: Base class of all loot-generating classes.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Base class of all loot-generating classes.
loot_pool<native><public> := class<abstract><unique>:
    # Returns the entities to be granted as loot, as determined by `Context`.
    # Fails if a loot selection cannot be made.
    SelectLoot<public>(Context:loot_context)<transacts><decides>:[]entity
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Functions
| Function | Description (digest) |
| --- | --- |
| [SelectLoot](SelectLoot.md) | Returns the entities to be granted as loot, as determined by `Context`. Fails if a loot selection cannot be made. |

## Notes
- Experimental (`@experimental`) feature.
