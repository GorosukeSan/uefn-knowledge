# Colors.operator'*'

> Summary: Makes an ACES 2065-1 `color` from the component-wise product of `c0` and `c1`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Colors`

## Declaration
```verse
# Makes an ACES 2065-1 `color` from the component-wise product of `c0` and `c1`.
(/Verse.org/Colors:)operator'*'<native><public>(c0:color, c1:color)<converges>:color

# Makes an ACES 2065-1 `color` from each component of `c` scaled by `factor`.
(/Verse.org/Colors:)operator'*'<native><public>(c:color, factor:float)<converges>:color

# Makes an ACES 2065-1 `color` from each component of `c` scaled by `factor`.
(/Verse.org/Colors:)operator'*'<native><public>(c:color, factor:int)<converges>:color

# Makes an ACES 2065-1 `color` from each component of `c` scaled by `factor`.
(/Verse.org/Colors:)operator'*'<native><public>(factor:float, c:color)<converges>:color

# Makes an ACES 2065-1 `color` from each component of `c` scaled by `factor`.
(/Verse.org/Colors:)operator'*'<native><public>(factor:int, c:color)<converges>:color
```

- Overloads: 5

## Properties (from the declaration)
- `<converges>`: A pure computation that always terminates

## Behavior in the editor
- Partially verified (v44.00, in the editor): `White * 0.5, white * red` → `x0.5=(0.500009,0.499963,0.499963) xRed=(0.439646,0.089692,0.017509)`

## Example
```verse
using { /Verse.org/Colors }

# 光量を半分にする（線形の演算）
Dim(C:color)<computes>:color = C * 0.5
```
