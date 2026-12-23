# Colors.MakeColorFromHSV

> Summary: Makes an ACES 2065-1 `color` from `Hue`, `Saturation`, and `Value` components. Components use the HSV color model in the sRGB color space. Expected ranges: * `0.0 <= Hue <= 360.0` * `0.0 <= Saturation <= 1.0` * `0.0 <= Value <= 1.0` Values out of expected ranges will undergo range reduction and conversion.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Colors`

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

## Notes
- Hue is in degrees 0 to 360. Passing a value normalized to 0 to 1 is treated as degrees and stays almost red (`(0.333, 1, 1)` is `(0.439803, 0.090048, 0.017558)`; UEFN, in the editor).
- Converting the returned color back with `MakeHSVFromColor` matches the original `(Hue, S, V)` for values within range (`(120, 1, 1)` → `(120, 1, 1)`; UEFN, in the editor, `(200, 0.5, 0.8)` → the same value). Out-of-range Hue becomes the wrapped value (`400` → `40`, UEFN, in the editor), and out-of-range S and negative V become rounded values.

## Example
```verse
using { /Verse.org/Verse }
using { /Verse.org/Colors }

# 色相を一周させて虹色の列を作る
Rainbow(N:int)<computes>:[]color =
    for (I := 0..N-1):
        MakeColorFromHSV(360.0 * (1.0 * I) / (1.0 * N), 1.0, 1.0)
```
