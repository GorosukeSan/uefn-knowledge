# fort_outfit_cosmetic_prefab

> Summary: The prefab for a Fortnite outfit. It has a `MeshComponent` for the body mesh.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## How to use it
To make an outfit, start from one of the four templates with a body type rather than from this prefab, because the template decides the body type. [masculine_medium_outfit_template](../masculine_medium_outfit_template/README.md) shows the steps.

This type is handy when your code deals with any outfit prefab. This prints its name.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }

PrintOutfitName(Outfit:fort_outfit_cosmetic_prefab):void =
    Print(Outfit.DescriptionComponent.Name)
```

## Behavior and notes
It takes a single mesh. If hair and clothes are separate meshes, merge them first.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# The entity prefab for a Fortnite outfit: a fort_cosmetic_prefab whose cosmetic component is a fort_outfit_cosmetic_component.
fort_outfit_cosmetic_prefab<native><public> := class<concrete><epic_internal>(fort_cosmetic_prefab):
    MeshComponent<native><public>:mesh_component = external {}

    CosmeticComponent<override>:fort_outfit_cosmetic_component = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `MeshComponent` | `mesh_component` | The body mesh |
| `CosmeticComponent` | `fort_outfit_cosmetic_component` | The component that marks it as an outfit |

## Related
- [fort_cosmetic_prefab](../fort_cosmetic_prefab/README.md)
- [Dress players in your own look](../../../uefn/03_UI_Presentation/CustomOutfitCosmetics.md)
