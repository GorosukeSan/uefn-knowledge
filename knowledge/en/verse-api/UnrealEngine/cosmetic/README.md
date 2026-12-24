# cosmetic

> Summary: One item that changes how a character looks, such as an outfit. You can also read its name, description and icon.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Characters/Cosmetics`

## When to use it
Use it as the type of the entries in an outfit picker. To make an outfit of your own, build on `fort_outfit_cosmetic` instead ([dressing players in your own outfit](../../../uefn/03_UI_Presentation/CustomOutfitCosmetics.md)).

## How to use it
This makes one row of an outfit picker.

(type-checked, v44.10)
```verse
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Characters/Cosmetics }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }

MakeRow(Item:cosmetic):stack_box =
    Label := text_block{DefaultText := Item.GetName(), DefaultTextColor := NamedColors.White}
    Row := stack_box{Orientation := orientation.Horizontal}
    if (Picture := Item.GetIcon()?):
        Image := texture_block:
            DefaultImage := Picture
            DefaultDesiredSize := vector2{X := 96.0, Y := 96.0}
        Row.AddWidget(stack_box_slot{Widget := Image})
    Row.AddWidget(stack_box_slot{Widget := Label})
    Row
```

Because the name and picture come from the item, the screen code stays the same when you add outfits.

## Behavior and notes
The name and descriptions come from the prefab under `DefaultCosmeticStyle` in `Styles`. With `Styles` empty, the name and descriptions are empty text and the icon is `false` (v44.00). If you see a blank row, check `Styles` first.

To try out the screen on its own, pass the ready-made `creative_mannequin_outfit{}`. On v44.00 it had the name `UEFN Mannequin`, the description `The default mannequin outfit.` and an icon.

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
| Field | Type | Description |
| --- | --- | --- |
| `Styles` | `[cosmetic_style]castable_concrete_subtype(cosmetic_prefab)` | The prefab for each style |

## Functions
| Function | Description |
| --- | --- |
| `GetName` | Returns the display name |
| `GetShortDescription` | Returns the short description |
| `GetDescription` | Returns the full description |
| `GetIcon` | Returns the icon, or `false` if there is none |

## Related
- [cosmetic_loadout_component](../cosmetic_loadout_component/README.md)
- [cosmetic_prefab](../cosmetic_prefab/README.md)
- [cosmetic_style](../cosmetic_style/README.md)
