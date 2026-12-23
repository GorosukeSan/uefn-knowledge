# Verse.Round

> Summary: Returns `Val` rounded to the nearest `int`. When the fractional part of `Val` is `0.5`, rounds to the nearest *even* `int` (per the IEEE-754 default rounding mode). Fails if `not IsFinite(Val)`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Returns `Val` rounded to the nearest `int`. When the fractional part of `Val` is `0.5`, rounds to the nearest *even* `int` (per the IEEE-754 default rounding mode).
# Fails if `not IsFinite(Val)`.
Round<native><public>(Val:float)<decides><reads><predicts>:int
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `.5 cases of Round (0.5, 1.5, 2.5, -0.5, -1.5)` → `0.5:0 1.5:2 2.5:2 -0.5:0 -1.5:-2`

## Specification
- `GetIntegerOrRuntimeError`: if the rounded value is `>= 2^63` or `< -2^63`, a runtime error `ErrRuntime_IntegerBoundsExceeded` occurs (not a failure; it stops even inside `if`). If it is in range, it becomes int64. Ceil / Floor / Round / Int all behave the same way.
- Accepted range: the rounded result is `-9223372036854775808` (-2^63) or more and below `9223372036854775808.0` (2^63). The largest float below 2^63 is `9223372036854774784.0`.
- `<reads>` is attached because the declaration has it. It cannot be called from a function with `<computes>`.
- Check of round-half-to-even: Partially verified (in the editor).

## Notes
- It is not round-half-up (.5 is not always rounded up). When you always want .5 to go up, use `Floor[X + 0.5]` (watch the direction for negative values).
- A finite value out of range does not make `<decides>` fail; it stops with a runtime error (common to Ceil / Floor / Round / Int; Partially verified (in the editor, Int only)). When large values may arrive, check the range first, as in `X > -9.0e18, X < 9.0e18`, before calling.
- A value that became 2.9999999999999996 through rounding error also becomes 3, so when converting a calculation result to an int, Round is safer than Floor / Int (→ [Floor](Floor.md)).

## Example
```verse
SafeRound(X:float)<reads><decides>:int =
    X > -9.0e18
    X < 9.0e18
    Round[X]
```
