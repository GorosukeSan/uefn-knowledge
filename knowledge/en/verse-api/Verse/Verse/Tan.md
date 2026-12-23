# Verse.Tan

> Summary: Returns the tangent of `X`, where `X` is interpreted as a value in radians, if `IsFinite[X]`. Returns `NaN` if `not IsFinite[X]`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the tangent of `X`, where `X` is interpreted as a value in radians, if `IsFinite[X]`.
# Returns `NaN` if `not IsFinite[X]`.
Tan<native><public>(X:float)<reads><predicts>:float
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Tan(π/4)` → `1.000000`
- Verified (v44.00, in the editor; agrees with the inverse function and the defining formula): `Compare Exp and Log with each other's inverse and Pow, and hyperbolic / trigonometric functions with their defining formulas` → `exp/pow=1 log(exp)=1 log2(8)=1 sinh=1 cosh=1 tanh=1 artanh=1 tan=1 arccos=1 arccosVsArcSin=1 sgn=1-101`

## Specification
- The angle is in radians. From degrees, use `Deg * PiFloat / 180.0`. `PiFloat` is the constant of `/Verse.org/Verse` (3.141592653589793…).

## Notes
- Since π/2 cannot be represented exactly as a float, `Tan(PiFloat / 2.0)` gives about 1.6e16, not Inf.

## Example
```verse
# 俯角と水平距離から高さ
HeightFromAngle(Dist:float, Radians:float)<reads>:float = Dist * Tan(Radians)
```
