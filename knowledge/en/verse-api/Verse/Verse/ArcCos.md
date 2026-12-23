# Verse.ArcCos

> Summary: Returns the inverse cosine (arccosine) of `X` as a value in radians if `-1.0 <= X <= 1.0`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the inverse cosine (arccosine) of `X` as a value in radians if `-1.0 <= X <= 1.0`.
ArcCos<native><public>(X:float)<reads><predicts>:float
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ArcCos(1), ArcCos(-1)` → `0.000000 3.141593`
- Verified (v44.00, in the editor; agrees with the inverse function and the defining formula): `Compare Exp and Log with each other's inverse and Pow, and hyperbolic / trigonometric functions with their defining formulas` → `exp/pow=1 log(exp)=1 log2(8)=1 sinh=1 cosh=1 tanh=1 artanh=1 tan=1 arccos=1 arccosVsArcSin=1 sgn=1-101`

## Specification
- NaN makes both comparisons false, so it is treated as 1.0 and becomes `ArcCos(NaN) = 0`.

## Notes
- When computing an angle from a dot product (`ArcCos(Dot(A, B))`), it does not become NaN even if rounding error makes it 1.0000000000000002 (it is clamped). However, it is safer to put `Clamp` in between to prepare for future changes.
- NaN turns into 0.

## Example
```verse
# 誤差ではみ出しても NaN と 0 を取り違えないよう、先に範囲へ収める
AngleBetween(CosValue:float)<reads>:float = ArcCos(Clamp(CosValue, -1.0, 1.0))
```
