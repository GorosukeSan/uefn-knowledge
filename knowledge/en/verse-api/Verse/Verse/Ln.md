# Verse.Ln

> Summary: Returns the natural logarithm of `X`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the natural logarithm of `X`.
Ln<native><public>(X:float)<reads><predicts>:float
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Ln(e^2), Ln(0), Ln(-1)` → `2.000000 zero=-Inf neg=NaN`

## Specification
- 0 and -0.0 give -Inf, and a negative value gives NaN (it does not fail).

## Notes
- It does not fail, so the -Inf of `Ln(0.0)` flows straight into later calculations. If needed, check the result with `IsFinite[]`.

## Example
```verse
# 10 を底にした桁数の目安（X > 0）
Digits(X:float)<reads>:float = Log(10.0, X)
```
