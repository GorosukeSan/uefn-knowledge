# cosmetic_prefab

> Summary: The entity prefab for a cosmetic. Its icon_component and description_component provide the cosmetic's icon, name and descriptions.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Characters/Cosmetics`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# The entity prefab for a cosmetic. Its icon_component and description_component provide the cosmetic's icon, name and descriptions.
cosmetic_prefab<native><public> := class<concrete>(entity):
    # Marks the entity as a cosmetic.
    CosmeticComponent<native><public>:cosmetic_component = external {}

    # Provides the icon representing this cosmetic.
    IconComponent<native><public>:icon_component = external {}

    # Provides the name and descriptions of this cosmetic.
    DescriptionComponent<native><public>:description_component = external {}
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `CosmeticComponent` | `CosmeticComponent<native><public>:cosmetic_component = external {}` | Marks the entity as a cosmetic. |
| `IconComponent` | `IconComponent<native><public>:icon_component = external {}` | Provides the icon representing this cosmetic. |
| `DescriptionComponent` | `DescriptionComponent<native><public>:description_component = external {}` | Provides the name and descriptions of this cosmetic. |

## Behavior in the editor
(Unverified)
