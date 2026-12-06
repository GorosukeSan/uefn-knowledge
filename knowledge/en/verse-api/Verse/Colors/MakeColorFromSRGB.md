# Colors.MakeColorFromSRGB

> Summary: Makes an ACES 2065-1 `color` from sRGB components `Red`, `Green`, and `Blue`. Normal sRGB component values are between `0.0` and `1.0`, but this can handle larger values.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Colors`

## Declaration
```verse
# Makes an ACES 2065-1 `color` from sRGB components `Red`, `Green`, and `Blue`.
# Normal sRGB component values are between `0.0` and `1.0`, but this can handle larger values.
MakeColorFromSRGB<native><public>((local:)Red:float, (local:)Green:float, (local:)Blue:float)<converges>:color
```

## Properties (from the declaration)
- `<converges>`: A pure computation that always terminates

## Behavior in the editor
- Partially verified (v44.00, in the editor): `R,G,B of MakeColorFromSRGB(0.5,0.5,0.5) and the value converted back with MakeSRGBFromColor` → `linear=(0.214045,0.214025,0.214025) back=(0.500000,0.500000,0.500000)`
