# cosmetic

> Summary: cosmetic
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Characters/Cosmetics`

## Declaration
```verse
cosmetic<native><public> := class<abstract><unique><castable>:
    @available {MinUploadedAtFNVersion := 4400}
    @editable
    # The prefab that presents this cosmetic in each style. The DefaultCosmeticStyle prefab's description_component and icon_component are the cosmetic's display data.
    Styles<native><public>:[cosmetic_style]castable_concrete_subtype(cosmetic_prefab) = external {}

    # Display name, read from the default style's prefab.
    GetName<native><public>()<reads>:message

    # Full description, read from the default style's prefab.
    GetDescription<native><public>()<reads>:message

    # Short description, read from the default style's prefab.
    GetShortDescription<native><public>()<reads>:message

    # Icon, if the default style's prefab has one.
    GetIcon<native><public>()<reads>:?texture
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Styles` `@editable` | `Styles<native><public>:[cosmetic_style]castable_concrete_subtype(cosmetic_prefab) = external {}` | The prefab that presents this cosmetic in each style. The DefaultCosmeticStyle prefab's description_component and icon_component are the cosmetic's display data |

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetName](GetName.md) | Display name, read from the default style's prefab. |
| [GetDescription](GetDescription.md) | Full description, read from the default style's prefab. |
| [GetShortDescription](GetShortDescription.md) | Short description, read from the default style's prefab. |
| [GetIcon](GetIcon.md) | Icon, if the default style's prefab has one. |

## Behavior in the editor
(Unverified)
