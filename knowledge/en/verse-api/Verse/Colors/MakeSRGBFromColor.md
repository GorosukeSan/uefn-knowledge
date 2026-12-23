# Colors.MakeSRGBFromColor

> Summary: Makes an sRGB `tuple` by converting `InColor` from an ACES 2065-1 `color` to sRGB.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Colors`

## Declaration
```verse
# Makes an sRGB `tuple` by converting `InColor` from an ACES 2065-1 `color` to sRGB.
MakeSRGBFromColor<native><public>(InColor:color)<converges>:tuple(float, float, float)
```

## Properties (from the declaration)
- `<converges>`: A pure computation that always terminates

## Behavior in the editor
- Partially verified (v44.00, in the editor): `MakeSRGBFromColor of the sRGB value (255,128,0), Red, and sRGB(0.5,0.5,0.5)` → `srgb(255,128,0)->(1.000000,0.501961,0.000000) red=(1.000000,-0.000000,-0.000000) gray=(0.500000,0.500000,0.500000)`
- Partially verified (v44.00, in the editor): `MakeSRGBFromColor of an out-of-range color{R=2, G=0, B=-1} (does it clamp)` → `over=(1.947450,-8.383422,1.058281)`
- Partially verified (v44.00, in the editor): `Round trip: build with MakeColorFromSRGB from out-of-range sRGB (1.5, -0.2, 2.0) and convert back with MakeSRGBFromColor. Also White*4 and Black-White` → `MakeColorFromSRGB(1.5,-0.2,2.0) -> aces (R=2.006880,G=0.733973,B=4.362324) -> back to srgb (1.500000,0.200000,2.000000) | White*4 -> (1.824796,1.824796,1.824796) | Black-White -> (1.000000,1.000000,1.000000)`
- Partially verified (v44.00, in the editor): `Boundary inputs: convert values slightly above 1 (1.0 / 1.0001 / 1.5 / 100) and negative values (-0.0001 / -1) one channel at a time (if clamped, they stop at 1 or 0)` → `R channel: 1.0=(1.495969,-3.569572,-0.197986) 1.0001=(1.496034,-3.569929,-0.198006) 1.5=(1.781431,-5.354359,-0.296979) 100=(10.511632,-356.957237,-19.798617) | G channel: -0.0001=(-0.001465,0.001774,-0.000198) -1=(-14.654865,1.148821,-1.977155)`

## Specification
- Not clamped to 0 to 1. If an ACES color is outside the sRGB range (gamut), sRGB values exceed 1 or become negative (G of `color{R:=2, G:=0, B:=1}` is -8.38; UEFN, in the editor).
- Round trip: `MakeColorFromSRGB(a)` → `MakeSRGBFromColor` returns to `a` (`(0.5, 0.5, 0.5)` → `(0.5, 0.5, 0.5)`; the UEFN editor record and recalculation agree). However, a negative input comes back as its absolute value (`-0.2` is `0.2`).

## Notes
- An out-of-range color is not clamped. color{R=2, G=0, B=-1} becomes (1.947450, -8.383422, 1.058281).

## Example
```verse
using { /Verse.org/Verse }
using { /Verse.org/Colors }

# sRGB の 0〜255 の整数にする（丸めと範囲内への収めを含む）
Byte(X:float)<reads>:int =
    if (V := Round[X * 255.0]) then Clamp(V, 0, 255) else 0

ToByte(C:color)<reads>:tuple(int, int, int) =
    SRGB := MakeSRGBFromColor(C)
    (Byte(SRGB(0)), Byte(SRGB(1)), Byte(SRGB(2)))
```
