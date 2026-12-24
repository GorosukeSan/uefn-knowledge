# Colors

> Summary: The module for making, converting and calculating a `color`. It builds colors for UI and lights from hex codes, 0 to 255 values or a hue.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Colors`

## Making a color
| What you have | Use |
| --- | --- |
| A name such as `Orange` | [NamedColors](../NamedColors/README.md) |
| A code such as `"#FF8000"` | `MakeColorFromHex("#FF8000")` |
| Three numbers from 0 to 255 | `MakeColorFromSRGBValues(255, 128, 0)` |
| Three numbers from 0 to 1 | `MakeColorFromSRGB(1.0, 0.5, 0.0)` |
| Hue, saturation, brightness | `MakeColorFromHSV(30.0, 1.0, 1.0)` |
| The color temperature of a lamp or daylight | `MakeColorFromTemperature(3000.0)` |

Pass colors from image editors and palette sites through these functions. Writing `color{R := 1.0, G := 0.5, B := 0.0}` directly gives a different color, because a `color` stores its values on another basis (ACES 2065-1). Made from `"#FF8000"`, the values inside are (0.522, 0.265, 0.042) (v44.00).

## How to use it
This bar changes from red to green with the remaining health.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

health_bar_view<public> := class:

    Bar<public>:color_block = color_block{DefaultDesiredSize := vector2{X := 300.0, Y := 24.0}}

    # Call when the health changes. Ratio is 0 to 1
    Update<public>(Ratio:float):void =
        Amount := Clamp(Ratio, 0.0, 1.0)
        # Red at 0, yellow at 0.5, green at 1
        Bar.SetColor(MakeColorFromHSV(120.0 * Amount, 1.0, 1.0))
        Bar.SetDesiredSize(vector2{X := 300.0 * Amount, Y := 24.0})
```

A hue of 0 is red, 120 green and 240 blue. Multiplying the ratio by 120 passes through yellow, and the result is less muddy than mixing red and green.

## Behavior and notes
- The hue of `MakeColorFromHSV` is in degrees, 0 to 360. A value from 0 to 1 comes out almost red. Above 360 it wraps around, so 400 equals 40.
- `MakeColorFromHex` does not fail for text it cannot read. It returns black. If something turns black, check the spelling of the code.
- `MakeColorFromSRGBValues` and `MakeColorFromSRGB` do not bring values outside 0 to 255 or 0 to 1 into range. Apply `Clamp` to computed values first.
- Results of `+`, `-` and `*` are not limited either. Black minus white gives negative values. `Color / 0.0` fails.
- To shift only the hue of a color, split it into three numbers with `MakeHSVFromColor`, change one and build the color again.
- A `color` has no opacity. Pass it separately, as with `DefaultOpacity` of `color_block`, or use `color_alpha`. `Over[Front, Back]` returns two `color_alpha` values blended, and fails if both are fully transparent.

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

# Makes an ACES 2065-1 `color` from the integer sRGB components `Red`, `Green`, and `Blue`.
# Valid sRGB component values are between '0' and '255', inclusive.
MakeColorFromSRGBValues<native><public>((local:)Red:int, (local:)Green:int, (local:)Blue:int)<converges>:color

# Makes an ACES 2065-1 `color` from sRGB components `Red`, `Green`, and `Blue`.
# Normal sRGB component values are between `0.0` and `1.0`, but this can handle larger values.
MakeColorFromSRGB<native><public>((local:)Red:float, (local:)Green:float, (local:)Blue:float)<converges>:color

# Makes an ACES 2065-1 `color` from `Hue`, `Saturation`, and `Value` components.
# Components use the HSV color model in the sRGB color space. Expected ranges:
# * `0.0 <= Hue <= 360.0`
# * `0.0 <= Saturation <= 1.0`
# * `0.0 <= Value <= 1.0`
# Values out of expected ranges will undergo range reduction and conversion.
MakeColorFromHSV<native><public>(Hue:float, Saturation:float, Value:float)<converges>:color

# Makes an ACES 2065-1 `color` from the chromaticity of a blackbody radiator at `Temperature` Kelvin.
# `Temperature` is clamped such that `0 <= Temperature`.
MakeColorFromTemperature<native><public>(Temperature:float)<converges>:color

# Makes an sRGB `tuple` by converting `InColor` from an ACES 2065-1 `color` to sRGB.
MakeSRGBFromColor<native><public>(InColor:color)<converges>:tuple(float, float, float)

# Makes an HSV `tuple` by converting `InColor` from an ACES 2065-1 `color` to sRGB and applying the HSV color model.
MakeHSVFromColor<native><public>(InColor:color):tuple(float, float, float)

@available {MinUploadedAtFNVersion := 3800}
# Makes a new `color_alpha` from individual `R`, `G`, `B`, `A` component values.
MakeColorAlpha<public>(R:float, G:float, B:float, ?A:float = external {})<computes>:color_alpha = external {}

@available {MinUploadedAtFNVersion := 3800}
# Blend colors `CA1` and `CA2` with `CA1` over `CA2` using two non-premultiplied `color_alpha` values.
# Alpha components are clamped between `0.0` and `1.0`. Fails if the value of both clamped Alpha components are `0.0`.
Over<public>(CA1:color_alpha, CA2:color_alpha)<decides><reads>:color_alpha = external {}

# Makes an ACES 2065-1 `color` from the component-wise sum of `c0` and `c1`.
(/Verse.org/Colors:)operator'+'<native><public>(c0:color, c1:color)<converges>:color

# Makes an ACES 2065-1 `color` from the component-wise difference of `c0` and `c1`.
(/Verse.org/Colors:)operator'-'<native><public>(c0:color, c1:color)<converges>:color

# Makes an ACES 2065-1 `color` from the component-wise product of `c0` and `c1`.
(/Verse.org/Colors:)operator'*'<native><public>(c0:color, c1:color)<converges>:color

# Makes an ACES 2065-1 `color` from each component of `c` scaled by `factor`.
(/Verse.org/Colors:)operator'*'<native><public>(c:color, factor:float)<converges>:color

# Makes an ACES 2065-1 `color` from each component of `c` scaled by `factor`.
(/Verse.org/Colors:)operator'*'<native><public>(c:color, factor:int)<converges>:color

# Makes an ACES 2065-1 `color` from each component of `c` scaled by `factor`.
(/Verse.org/Colors:)operator'*'<native><public>(factor:float, c:color)<converges>:color

# Makes an ACES 2065-1 `color` from each component of `c` scaled by `factor`.
(/Verse.org/Colors:)operator'*'<native><public>(factor:int, c:color)<converges>:color

# Makes an ACES 2065-1 `color` from each component of `c` divided by `factor`.
(/Verse.org/Colors:)operator'/'<native><public>(c:color, factor:float)<decides><converges>:color

# Makes an ACES 2065-1 `color` from each component of `c` divided by `factor`.
(/Verse.org/Colors:)operator'/'<native><public>(c:color, factor:int)<decides><converges>:color
```

## Functions
| Function | Description |
| --- | --- |
| `MakeColorFromHex` | From a color code. The `#` is optional. Reads 3, 6 or 8 digits. |
| `MakeColorFromSRGBValues`, `MakeColorFromSRGB` | From integers 0 to 255, or decimals 0 to 1. |
| `MakeColorFromHSV` | From hue (0 to 360), saturation and brightness (0 to 1). |
| `MakeColorFromTemperature` | From a color temperature in Kelvin. Lower is redder. |
| `MakeSRGBFromColor`, `MakeHSVFromColor` | Turn a color back into three numbers. |
| `MakeColorAlpha` | A color with opacity, 1 when omitted. |
| `Over` | Blends two colors with opacity. |
| `+`, `-`, `*`, `/` | Component-wise math. `Color * 0.5` is darker. |

## Related
- [NamedColors](../NamedColors/README.md)
- [learn: setting colors](https://learn.gorosuke.net/en/useful-api/ui/color/)
