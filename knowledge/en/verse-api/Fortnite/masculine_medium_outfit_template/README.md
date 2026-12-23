# masculine_medium_outfit_template

> Summary: The prefab for the masculine medium body type. To make an outfit with this body type, make a prefab in the editor based on it, remove its existing mesh component (a placeholder cube), add a mesh component with your mesh, then subclass fort_outfit_cosmetic in Verse and map DefaultCosmeticStyle to your prefab in Styles. An entity has only one component of each type, so the placeholder has to be removed before the new mesh component is added.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# The prefab for the masculine medium body type. To make an outfit with this body type, make a prefab in the editor based on it, remove its existing mesh component (a placeholder cube), add a mesh component with your mesh, then subclass fort_outfit_cosmetic in Verse and map DefaultCosmeticStyle to your prefab in Styles. An entity has only one component of each type, so the placeholder has to be removed before the new mesh component is added.
masculine_medium_outfit_template<public> := class<concrete>(fort_outfit_cosmetic_prefab):
    DescriptionComponent<override>:description_component = external {}
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `DescriptionComponent` | `DescriptionComponent<override>:description_component = external {}` |  |

## Behavior in the editor
(Unverified)
