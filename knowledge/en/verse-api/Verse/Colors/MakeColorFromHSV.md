# Colors.MakeColorFromHSV

> Summary: Makes an ACES 2065-1 `color` from `Hue`, `Saturation`, and `Value` components. Components use the HSV color model in the sRGB color space. Expected ranges: * `0.0 <= Hue <= 360.0` * `0.0 <= Saturation <= 1.0` * `0.0 <= Value <= 1.0` Values out of expected ranges will undergo range reduction and conversion.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Colors`

## Declaration
```verse
# Makes an ACES 2065-1 `color` from `Hue`, `Saturation`, and `Value` components.
# Components use the HSV color model in the sRGB color space. Expected ranges:
# * `0.0 <= Hue <= 360.0`
# * `0.0 <= Saturation <= 1.0`
# * `0.0 <= Value <= 1.0`
# Values out of expected ranges will undergo range reduction and conversion.
MakeColorFromHSV<native><public>(Hue:float, Saturation:float, Value:float)<converges>:color
```

## Properties (from the declaration)
- `<converges>`: A pure computation that always terminates

## Behavior in the editor
- Partially verified (v44.00, in the editor): `MakeColorFromHSV(120,1,1) and (0.333,1,1), converted back with MakeHSVFromColor` → `h120=(0.382988,0.813441,0.111537) h0.333=(0.439803,0.090048,0.017558) hsvBack=(120.000000,1.000000,1.000000)`
