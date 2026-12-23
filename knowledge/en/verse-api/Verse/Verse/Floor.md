# Verse.Floor

> Summary: Returns the largest `int` that is less than or equal to `Val`. Fails if `not IsFinite(Val)`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Returns the largest `int` that is less than or equal to `Val`.
# Fails if `not IsFinite(Val)`.
Floor<native><public>(Val:float)<decides><reads><predicts>:int
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Floor[1.8], Floor[-1.2]` → `1,-2`

## Specification
- `GetIntegerOrRuntimeError`: if the rounded value is `>= 2^63` or `< -2^63`, a runtime error `ErrRuntime_IntegerBoundsExceeded` occurs (not a failure; it stops even inside `if`). If it is in range, it becomes int64. Ceil / Floor / Round / Int all behave the same way.
- Accepted range: the rounded result is `-9223372036854775808` (-2^63) or more and below `9223372036854775808.0` (2^63). The largest float below 2^63 is `9223372036854774784.0`.
- `<reads>` is attached because the declaration has it. It cannot be called from a function with `<computes>`.
- Separately, there is a built-in `Floor` that takes a rational number (the result of `int / int`). It is called with `Floor(7/2)` and round brackets. The one that fails is `/` (when dividing by 0). It is not listed in the digest's declaration of Floor.

## Notes
- For negative values, the result differs from Int (toward 0) (`Floor[-1.2] = -2`, `Int[-1.2] = -1`).
- A value that ends up slightly below an integer because of calculation error becomes 1 smaller (`Floor[Log(10.0, 1000.0)] = 2`). For values that should be integers, use Round.
- To round down an int / int division, do not go through float; use `Floor(A / B)` (the rational version) or [Quotient](Quotient.md) (the direction differs when the divisor is negative).
- A finite value out of range does not make `<decides>` fail; it stops with a runtime error (common to Ceil / Floor / Round / Int; Partially verified (in the editor, Int only)). When large values may arrive, check the range first, as in `X > -9.0e18, X < 9.0e18`, before calling.

## Example
```verse
# int の割り算を切り捨て（0 で割ったら 0）
Half(N:int)<computes>:int = if (H := Floor(N / 2)) then H else 0
```
