# Colors.operator'-'

> Summary: Makes an ACES 2065-1 `color` from the component-wise difference of `c0` and `c1`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Colors`

## Declaration
```verse
# Makes an ACES 2065-1 `color` from the component-wise difference of `c0` and `c1`.
(/Verse.org/Colors:)operator'-'<native><public>(c0:color, c1:color)<converges>:color
```

## Properties (from the declaration)
- `<converges>`: A pure computation that always terminates

## Behavior in the editor
- Partially verified (v44.00, in the editor): `(1,0.5,0.25) - (0.25,0.5,1)` → `(R=0.750000,G=0.000000,B=-0.750000)`
- Partially verified (v44.00, in the editor): `NamedColors.Black - NamedColors.White (does it go negative)` → `black-white=(R=-1.000018,G=-0.999926,B=-0.999927)`

## Example
```verse
using { /Verse.org/Colors }

# 2 色の差（成分ごと）
Diff(A:color, B:color)<computes>:color = A - B
```
