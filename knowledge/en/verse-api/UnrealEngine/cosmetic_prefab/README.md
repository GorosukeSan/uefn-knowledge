# cosmetic_prefab

> Summary: The prefab behind a cosmetic item. It brings together the components for its name, descriptions and icon.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Characters/Cosmetics`

## How to use it
To make a Fortnite outfit, start from one of the body templates (such as [masculine_medium_outfit_template](../../Fortnite/masculine_medium_outfit_template/README.md)) rather than from this.

You meet this type when you fill in `Styles` on a `cosmetic`. Pass the class name `my_prefab`, not a value such as `my_prefab{}`.

## Behavior and notes
The name and picture in an outfit picker are the ones in this prefab's `DescriptionComponent` and `IconComponent`. If you leave them as they are, the template's own name shows up.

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

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `CosmeticComponent` | `cosmetic_component` | The component that marks it as a cosmetic |
| `IconComponent` | `icon_component` | The icon |
| `DescriptionComponent` | `description_component` | The name and descriptions |

## Related
- [cosmetic](../cosmetic/README.md)
- [icon_component](../../Verse/icon_component/README.md)
- [description_component](../../Verse/description_component/README.md)
