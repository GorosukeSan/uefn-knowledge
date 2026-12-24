# Verse.Tanh

> Summary: Returns the hyperbolic tangent of `X`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the hyperbolic tangent of `X`.
Tanh<native><public>(X:float)<reads><predicts>:float
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- v44.00: `Tanh(1)` → `0.761594`
- v44.00: `Compare Exp and Log with each other's inverse and Pow, and hyperbolic / trigonometric functions with their defining formulas` → `exp/pow=1 log(exp)=1 log2(8)=1 sinh=1 cosh=1 tanh=1 artanh=1 tan=1 arccos=1 arccosVsArcSin=1 sgn=1-101`

## Example
```verse
# Smoothly map -1 to 1 onto 0 to 1 (0.5 at X = 0)
Soft01(X:float)<reads>:float = (Tanh(X) + 1.0) / 2.0
```
