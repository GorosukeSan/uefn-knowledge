# Verse.Sinh

> Summary: Returns the hyperbolic sine of `X`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the hyperbolic sine of `X`.
Sinh<native><public>(X:float)<reads><predicts>:float
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- v44.00: `Sinh(1)` → `1.175201`
- v44.00: `Compare Exp and Log with each other's inverse and Pow, and hyperbolic / trigonometric functions with their defining formulas` → `exp/pow=1 log(exp)=1 log2(8)=1 sinh=1 cosh=1 tanh=1 artanh=1 tan=1 arccos=1 arccosVsArcSin=1 sgn=1-101`

## Example
```verse
# Use Sinh only for X that stays within a finite range
SafeSinh(X:float)<reads>:float = Sinh(Clamp(X, -700.0, 700.0))
```
