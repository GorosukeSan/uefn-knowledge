# Colors.MakeHSVFromColor

> Summary: Makes an HSV `tuple` by converting `InColor` from an ACES 2065-1 `color` to sRGB and applying the HSV color model.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Colors`

## Declaration
```verse
# Makes an HSV `tuple` by converting `InColor` from an ACES 2065-1 `color` to sRGB and applying the HSV color model.
MakeHSVFromColor<native><public>(InColor:color):tuple(float, float, float)
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `MakeHSVFromColor of Red / Lime / Blue / Black / White` → `red=(0.000000,1.000000,1.000000) lime=(120.000000,1.000000,1.000000) blue=(240.000000,1.000000,1.000000) black=(0.000000,0.000000,0.000000) white=(0.000000,0.000000,1.000000)`
- Partially verified (v44.00, in the editor): `Read back MakeColorFromHSV(200,0.5,0.8) and (400,1,1)` → `hsv(200,0.5,0.8)->(200.000000,0.500000,0.800000) hsv(400,1,1)->(40.000000,1.000000,1.000000)`

## Example
```verse
using { /Verse.org/Colors }

# 明るさ（HSV の Value）を返す。効果指定子の無い関数の中で呼ぶ
BrightnessOf(C:color):float =
    HSV := MakeHSVFromColor(C)
    HSV(2)
```
