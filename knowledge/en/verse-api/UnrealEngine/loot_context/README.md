# loot_context

> Summary: Data passed to a `loot_pool` when loot is requested.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/LootPools`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Data passed to a `loot_pool` when loot is requested.
loot_context<public> := class:
    # The entity that loot is being selected for.
    Instigator<public>:?entity = external {}

    # The `lootable_component` that initiated this call to `SelectLoot`.
    Owner<public>:?lootable_component = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Instigator` | `Instigator<public>:?entity = external {}` | The entity that loot is being selected for. |
| `Owner` | `Owner<public>:?lootable_component = external {}` | The `lootable_component` that initiated this call to `SelectLoot`. |

## Notes
- Experimental (`@experimental`) feature.
