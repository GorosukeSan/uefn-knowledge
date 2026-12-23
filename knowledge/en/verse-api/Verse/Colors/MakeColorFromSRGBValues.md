# Colors.MakeColorFromSRGBValues

> Summary: Makes an ACES 2065-1 `color` from the integer sRGB components `Red`, `Green`, and `Blue`. Valid sRGB component values are between '0' and '255', inclusive.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Colors`

## Declaration
```verse
# Makes an ACES 2065-1 `color` from the integer sRGB components `Red`, `Green`, and `Blue`.
# Valid sRGB component values are between '0' and '255', inclusive.
MakeColorFromSRGBValues<native><public>((local:)Red:int, (local:)Green:int, (local:)Blue:int)<converges>:color
```

## Properties (from the declaration)
- `<converges>`: A pure computation that always terminates

## Behavior in the editor
- Partially verified (v44.00, in the editor): `MakeColorFromSRGBValues(255,128,0) and out-of-range (300,-5,0)` → `(0.522310,0.265289,0.041586) over=(0.637827,0.131251,0.025550)`

## Example
```verse
using { /Verse.org/Verse }
using { /Verse.org/Colors }

# 0〜255 に丸めてから作る
SafeRGB(R:int, G:int, B:int)<computes>:color =
    MakeColorFromSRGBValues(Clamp(R, 0, 255), Clamp(G, 0, 255), Clamp(B, 0, 255))
```
