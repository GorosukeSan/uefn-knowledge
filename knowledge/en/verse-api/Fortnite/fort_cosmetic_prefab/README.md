# fort_cosmetic_prefab

> Summary: The basic prefab for something a Fortnite character can wear. You do not use it directly when making an outfit.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## How to use it
For an outfit, start from one of the four templates built on it, one for each body type.

- [masculine_medium_outfit_template](../masculine_medium_outfit_template/README.md)
- [feminine_medium_outfit_template](../feminine_medium_outfit_template/README.md)
- [masculine_large_outfit_template](../masculine_large_outfit_template/README.md)
- [feminine_large_outfit_template](../feminine_large_outfit_template/README.md)

## Behavior and notes
Only outfits can be worn (v44.10). To add a hat or something on the back, give another `entity` a mesh and have it follow the character.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# The entity prefab for a Fortnite cosmetic: a cosmetic_prefab whose cosmetic component is a fort_cosmetic_component.
fort_cosmetic_prefab<native><public> := class<concrete><epic_internal>((/UnrealEngine.com:)Characters.Cosmetics.cosmetic_prefab):
    CosmeticComponent<override>:fort_cosmetic_component = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `CosmeticComponent` | `fort_cosmetic_component` | The component that marks it as a cosmetic |

## Related
- [fort_outfit_cosmetic_prefab](../fort_outfit_cosmetic_prefab/README.md)
- [cosmetic_prefab](../../UnrealEngine/cosmetic_prefab/README.md)
