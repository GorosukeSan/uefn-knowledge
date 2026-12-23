# Colors.MakeColorFromHex

> Summary: Makes an ACES 2065-1 `color` from a CSS-style sRGB `hexString`. Supported formats are: * RGB * RRGGBB * RRGGBBAA * #RGB * #RRGGBB * #RRGGBBAA An invalid hex string will return `Black`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Colors`

## Declaration
```verse
# Makes an ACES 2065-1 `color` from a CSS-style sRGB `hexString`. Supported formats are:
# * RGB
# * RRGGBB
# * RRGGBBAA
# * #RGB
# * #RRGGBB
# * #RRGGBBAA
# An invalid hex string will return `Black`.
MakeColorFromHex<native><public>(hexString:string)<converges>:color
```

## Properties (from the declaration)
- `<converges>`: A pure computation that always terminates

## Behavior in the editor
- Partially verified (v44.00, in the editor): `MakeColorFromHex("#FF8000") / ("FF8000") / ("zz")` → `hash=(0.522310,0.265289,0.041586) nohash=(0.522310,0.265289,0.041586) invalid=(0.000000,0.000000,0.000000)`

## Example
```verse
using { /Verse.org/Colors }

Brand()<computes>:color = MakeColorFromHex("#FF8800")
```
