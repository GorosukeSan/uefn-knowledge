# masculine_medium_outfit_template

> Summary: The base prefab for a custom outfit on a masculine body of medium build. You make a prefab from it and put your own mesh inside.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## How to use it
The template you start from decides the outfit's body type, so pick the one of the four closest to your mesh.

1. In the editor, make a prefab based on `masculine_medium_outfit_template`
2. Remove the mesh component with the placeholder cube
3. Add a component with your own mesh
4. Write a class based on `fort_outfit_cosmetic` and link the prefab to it in `Styles`

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Characters/Cosmetics }

# In your island, use the class of the prefab you made in the editor
my_outfit_prefab := class(masculine_medium_outfit_template){}

my_outfit := class<concrete>(fort_outfit_cosmetic):
    Styles<override>:[cosmetic_style]castable_concrete_subtype(cosmetic_prefab) =
        map{DefaultCosmeticStyle => my_outfit_prefab}
```

Step 2 comes first because an `entity` can hold only one component of each type. While the cube is there, you cannot add your mesh.

[Dressing players in your own outfit](../../../uefn/03_UI_Presentation/CustomOutfitCosmetics.md) covers the rest, up to putting it on a character.

## Behavior and notes
Put the outfit's name and description in `DescriptionComponent` and its icon in `IconComponent`.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# The prefab for the masculine medium body type. To make an outfit with this body type, make a prefab in the editor based on it, remove its existing mesh component (a placeholder cube), add a mesh component with your mesh, then subclass fort_outfit_cosmetic in Verse and map DefaultCosmeticStyle to your prefab in Styles. An entity has only one component of each type, so the placeholder has to be removed before the new mesh component is added.
masculine_medium_outfit_template<public> := class<concrete>(fort_outfit_cosmetic_prefab):
    DescriptionComponent<override>:description_component = external {}
```

## Related
- [feminine_medium_outfit_template](../feminine_medium_outfit_template/README.md)
- [masculine_large_outfit_template](../masculine_large_outfit_template/README.md)
- [feminine_large_outfit_template](../feminine_large_outfit_template/README.md)
- [fort_outfit_cosmetic_prefab](../fort_outfit_cosmetic_prefab/README.md)
- [cosmetic](../../UnrealEngine/cosmetic/README.md)
