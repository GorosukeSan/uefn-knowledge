# Colors (module-level functions and values)

> Summary: Colors (module-level functions and values)
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Colors`
> Not observed in the editor; based on the declaration and its description in the digest.

## Functions
| Function | Description (digest) |
| --- | --- |
| [operator'+'](operator_add.md) | Makes an ACES 2065-1 `color` from the component-wise sum of `c0` and `c1`. |
| [operator'-'](operator_sub.md) | Makes an ACES 2065-1 `color` from the component-wise difference of `c0` and `c1`. |
| [operator'*'](operator_mul.md) | Makes an ACES 2065-1 `color` from the component-wise product of `c0` and `c1`. |
| [operator'/'](operator_div.md) | Makes an ACES 2065-1 `color` from each component of `c` divided by `factor`. |
| [MakeColorFromSRGB](MakeColorFromSRGB.md) | Makes an ACES 2065-1 `color` from sRGB components `Red`, `Green`, and `Blue`. Normal sRGB component values are between ` |
| [MakeSRGBFromColor](MakeSRGBFromColor.md) | Makes an sRGB `tuple` by converting `InColor` from an ACES 2065-1 `color` to sRGB. |
| [MakeColorFromSRGBValues](MakeColorFromSRGBValues.md) | Makes an ACES 2065-1 `color` from the integer sRGB components `Red`, `Green`, and `Blue`. Valid sRGB component values ar |
| [MakeColorFromHex](MakeColorFromHex.md) | Makes an ACES 2065-1 `color` from a CSS-style sRGB `hexString`. Supported formats are: * RGB * RRGGBB * RRGGBBAA * #RGB |
| [MakeColorFromHSV](MakeColorFromHSV.md) | Makes an ACES 2065-1 `color` from `Hue`, `Saturation`, and `Value` components. Components use the HSV color model in the |
| [MakeHSVFromColor](MakeHSVFromColor.md) | Makes an HSV `tuple` by converting `InColor` from an ACES 2065-1 `color` to sRGB and applying the HSV color model. |
| [MakeColorFromTemperature](MakeColorFromTemperature.md) | Makes an ACES 2065-1 `color` from the chromaticity of a blackbody radiator at `Temperature` Kelvin. `Temperature` is cla |
| [MakeColorAlpha](MakeColorAlpha.md) | Makes a new `color_alpha` from individual `R`, `G`, `B`, `A` component values. |
| [Over](Over.md) | Blend colors `CA1` and `CA2` with `CA1` over `CA2` using two non-premultiplied `color_alpha` values. Alpha components ar |
