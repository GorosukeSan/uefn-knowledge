# Colors.operator'+'

> Summary: Makes an ACES 2065-1 `color` from the component-wise sum of `c0` and `c1`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Colors`

## Declaration
```verse
# Makes an ACES 2065-1 `color` from the component-wise sum of `c0` and `c1`.
(/Verse.org/Colors:)operator'+'<native><public>(c0:color, c1:color)<converges>:color
```

## Properties (from the declaration)
- `<converges>`: A pure computation that always terminates

## Behavior in the editor
- Partially verified (v44.00, in the editor): `White + red, black - red` → `add=(1.439656,1.089625,1.017437) sub=(-0.439638,-0.089699,-0.017510)`

## Example
```verse
using { /Verse.org/Colors }

# 2 色の平均（`/` は失敗するので `* 0.5` を使う）
Mix(A:color, B:color)<computes>:color = (A + B) * 0.5
```
