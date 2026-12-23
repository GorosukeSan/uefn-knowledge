# Verse.Exp

> Summary: Returns the natural exponent of `X`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the natural exponent of `X`.
Exp<native><public>(X:float)<reads><predicts>:float
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Exp(1)` → `2.718282`
- Verified (v44.00, in the editor; agrees with the inverse function and the defining formula): `Compare Exp and Log with each other's inverse and Pow, and hyperbolic / trigonometric functions with their defining formulas` → `exp/pow=1 log(exp)=1 log2(8)=1 sinh=1 cosh=1 tanh=1 artanh=1 tan=1 arccos=1 arccosVsArcSin=1 sgn=1-101`

## Example
```verse
# 指数減衰（Half は半減期）
Decay(T:float, Half:float)<reads>:float = Exp(-Ln(2.0) * T / Half)
```
