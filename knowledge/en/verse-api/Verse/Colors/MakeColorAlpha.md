# Colors.MakeColorAlpha

> Summary: Makes a new `color_alpha` from individual `R`, `G`, `B`, `A` component values.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Colors`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# Makes a new `color_alpha` from individual `R`, `G`, `B`, `A` component values.
MakeColorAlpha<public>(R:float, G:float, B:float, ?A:float = external {})<computes>:color_alpha = external {}
```

## Properties (from the declaration)
- `<computes>`: pure computation
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `MakeColorAlpha(1,0.5,0.25) and ?A := 0.5` → `default=(1.000000,0.500000,0.250000,1.000000) a0.5=(0.500000)`

## Example
```verse
using { /Verse.org/Colors }

# sRGB の赤を半透明にする
HalfRed()<computes>:color_alpha =
    color_alpha{Color := MakeColorFromSRGB(1.0, 0.0, 0.0), A := 0.5}
```
