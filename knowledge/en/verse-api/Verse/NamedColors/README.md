# NamedColors

> Summary: Colors with names, such as `Red` and `SkyBlue`. Add `using { /Verse.org/Colors }` and write `NamedColors.Orange`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Colors/NamedColors`

## When to use it
They are quick for color coding in prototypes or a warning red, where the exact shade does not matter. The declarations do not show the values, so when you need the exact color, turn it back into three numbers from 0 to 1 with `MakeSRGBFromColor`.

Once the palette of your game is decided, keep constants made with [MakeColorFromHex](../Colors/README.md) in one place, so that you can change them together.

With a `using` for `NamedColors` itself you can write just `Red`, but it easily clashes with variables of the same name. Writing `NamedColors.` is safer.

## How to use it
This function picks a text color by the time left.

(type-checked, v44.10)
```verse
using { /Verse.org/Colors }

GetTimeColor<public>(SecondsLeft:float):color =
    if (SecondsLeft <= 5.0):
        NamedColors.Red
    else if (SecondsLeft <= 15.0):
        NamedColors.Orange
    else:
        NamedColors.White
```

## Names that mislead
- The most vivid green is `Lime`: hue 120, saturation 1, brightness 1 (v44.00).
- `Silver` is a lighter gray than `Gray` (v44.00).
- There is no transparent color. Set opacity where the color is used, for example with `DefaultOpacity`.

## List
All of them are of type `color`.

| Group | Names |
| --- | --- |
| Reds and pinks | `IndianRed`, `LightCoral`, `Salmon`, `DarkSalmon`, `LightSalmon`, `Crimson`, `Red`, `Firebrick`, `DarkRed`, `Pink`, `LightPink`, `Hotpink`, `DeepPink`, `MediumVioletRed`, `PaleVioletred` |
| Oranges and yellows | `Coral`, `Tomato`, `OrangeRed`, `DarkOrange`, `Orange`, `Gold`, `Yellow`, `LightYellow`, `LemonChiffon`, `LightGoldenrodYellow`, `PapayaWhip`, `Moccasin`, `PeachPuff`, `PaleGoldenrod`, `Khaki`, `DarkKhaki` |
| Greens | `GreenYellow`, `Chartreuse`, `LawnGreen`, `Lime`, `LimeGreen`, `PaleGreen`, `LightGreen`, `MediumSpringGreen`, `SpringGreen`, `MediumSeaGreen`, `SeaGreen`, `ForestGreen`, `Green`, `DarkGreen`, `YellowGreen`, `OliveDrab`, `Olive`, `DarkOliveGreen`, `MediumAquamarine`, `DarkSeaGreen` |
| Cyans | `LightSeaGreen`, `DarkCyan`, `Teal`, `Aqua`, `Cyan`, `LightCyan`, `PaleTurquoise`, `Aquamarine`, `Turquoise`, `MediumTurquoise`, `DarkTurquoise`, `CadetBlue` |
| Blues | `SteelBlue`, `LightSteelBlue`, `PowderBlue`, `LightBlue`, `SkyBlue`, `LightSkyBlue`, `DeepSkyBlue`, `DodgerBlue`, `CornflowerBlue`, `RoyalBlue`, `Blue`, `MediumBlue`, `DarkBlue`, `Navy`, `MidnightBlue` |
| Purples | `Lavender`, `Thistle`, `Plum`, `Violet`, `Orchid`, `Fuchsia`, `Magenta`, `MediumOrchid`, `MediumPurple`, `BlueViolet`, `DarkViolet`, `DarkOrchid`, `DarkMagenta`, `Purple`, `Indigo`, `SlateBlue`, `DarkSlateBlue`, `MediumSlateBlue` |
| Browns | `Cornsilk`, `BlanchedAlmond`, `Bisque`, `NavajoWhite`, `Wheat`, `Burlywood`, `Tan`, `RosyBrown`, `SandyBrown`, `Goldenrod`, `DarkGoldenrod`, `Peru`, `Chocolate`, `SaddleBrown`, `Sienna`, `Brown`, `Maroon` |
| Near white | `White`, `Snow`, `Honeydew`, `MintCream`, `Azure`, `AliceBlue`, `GhostWhite`, `WhiteSmoke`, `SeaShell`, `Beige`, `OldLace`, `FloralWhite`, `Ivory`, `AntiqueWhite`, `Linen`, `LavenderBlush`, `MistyRose` |
| Grays and black | `Gainsboro`, `LightGray`, `LightGrey`, `Silver`, `DarkGray`, `DarkGrey`, `Gray`, `Grey`, `DimGray`, `DimGrey`, `LightSlateGray`, `LightSlateGrey`, `SlateGray`, `SlateGrey`, `DarkSlateGray`, `DarkSlateGrey`, `Black` |

## Related
- [Colors (functions for making colors)](../Colors/README.md)
