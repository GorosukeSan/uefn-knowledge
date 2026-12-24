# Verse.Sgn

> Summary: Returns the sign of `Val`: * `1` if `Val > 0` * `0` if `Val = 0` * `-1` if `Val < 0`
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
# Returns the sign of `Val`:
# * `1` if `Val > 0`
# * `0` if `Val = 0`
# * `-1` if `Val < 0`
Sgn<public>(Val:int)<computes><predicts>:int = external {}

# Returns the sign of `Val`:
# * `1.0` if `Val > 0.0`
# * `0.0` if `Val = 0.0`
# * `-1.0` if `Val < 0.0`
# * `NaN` if `Val = NaN`
Sgn<public>(Val:float)<computes><predicts>:float = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<computes>`: pure computation

## Behavior in the editor
- v44.00: `Sgn(-5), Sgn(0), Sgn(2.5), Sgn(-0.0)` → `-1 0 1.000000 0.000000`
- v44.00: `Compare Exp and Log with each other's inverse and Pow, and hyperbolic / trigonometric functions with their defining formulas` → `exp/pow=1 log(exp)=1 log2(8)=1 sinh=1 cosh=1 tanh=1 artanh=1 tan=1 arccos=1 arccosVsArcSin=1 sgn=1-101`

## Example
```verse
# Extract only the direction (-1 / 0 / 1)
DirectionOf(Delta:int)<computes>:int = Sgn(Delta)
```
