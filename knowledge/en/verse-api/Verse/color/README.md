# color
> Summary: A color as three numbers for red, green and blue. Colors for UI, lights and materials all use this type.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Colors`

## When to use it
You will rarely write the numbers yourself as `color{R := 1.0, …}`. Use [NamedColors](../NamedColors/README.md) for named colors and the functions in [Colors](../Colors/README.md) for others, such as `MakeColorFromHex("#FF8000")` for a color code.

The numbers in this type use a different basis from screen colors (ACES 2065-1, linear). Pure red, `NamedColors.Red`, holds about (0.44, 0.09, 0.02), not (1, 0, 0). Writing 1.0 does not give the red you know from the screen.

## How to use it
With `@editable` you can pick the color in the editor. The type can also go into save data, so you can keep a color a player chose.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

team_banner_device := class(creative_device):
    # Team color, picked in the editor
    @editable
    TeamColor:color = NamedColors.SkyBlue

    OnBegin<override>()<suspends>:void =
        for (Player : GetPlayspace().GetPlayers(), PlayerUI := GetPlayerUI[Player]):
            Banner := color_block{DefaultColor := TeamColor}
            BannerSize := vector2{X := 400.0, Y := 12.0}
            Slot := MakeCanvasSlot(Banner, vector2{X := 40.0, Y := 40.0}, ?Size := BannerSize)
            PlayerUI.AddWidget(canvas{Slots := array{Slot}})
```

A default of `color{}` is black, with all three at 0. Use a visible color as the default, so a forgotten setting is easy to notice.

## Behavior and notes
- White made in two ways, `NamedColors.White` and `MakeColorFromSRGB(1.0, 1.0, 1.0)`, compared equal with `=` (v44.00). Colors read back from widgets, for example with `GetTint()`, may hold different values, so do not tell states apart with `=`.
- Opacity is not included. Pass it separately, like `DefaultOpacity` of `color_block`, or use [color_alpha](../color_alpha/README.md).

## Declaration
```verse
@import_as("/*.FVColor")
# Represents colors as RGB triples in the ACES 2065-1 color space.
# Component values are linear (i.e. `*gamma* = 1.0`).
color<native><public> := struct<concrete><computes><persistable><uht_comparable>:
    @editable
    # Red component of this `color`.
    R<native><predicts><public>:float = external {}

    @editable
    # Green component of this `color`.
    G<native><predicts><public>:float = external {}

    @editable
    # Blue component of this `color`.
    B<native><predicts><public>:float = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `R` | `float` | Red. Defaults to 0.0. |
| `G` | `float` | Green. Defaults to 0.0. |
| `B` | `float` | Blue. Defaults to 0.0. |

## Related
- [Colors (making and converting colors)](../Colors/README.md)
- [NamedColors](../NamedColors/README.md)
