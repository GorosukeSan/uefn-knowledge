# Verse.Int

> Summary: Returns the `int` that equals `Val` without the fractional part. Fails if `not IsFinite(val)`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Returns the `int` that equals `Val` without the fractional part.
# Fails if `not IsFinite(val)`.
Int<native><public>(Val:float)<decides><reads><predicts>:int
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Verified (v43.12, in the editor): `Int[1.0e30]` **does not fail**. "An unrecoverable Verse runtime error occurred: ErrRuntime_IntegerBoundsExceeded: A value does not fall inside the representable range of a Verse integer" stops all Verse in the session (the same if called inside `if`; a dialog appears in the editor).
- Partially verified (v44.00, in the editor): `Int[1.9], Int[-1.9]` → `1,-1`

## Specification
- `GetIntegerOrRuntimeError`: if the rounded value is `>= 2^63` or `< -2^63`, a runtime error `ErrRuntime_IntegerBoundsExceeded` occurs (not a failure; it stops even inside `if`). If it is in range, it becomes int64. Ceil / Floor / Round / Int all behave the same way.
- Accepted range: the rounded result is `-9223372036854775808` (-2^63) or more and below `9223372036854775808.0` (2^63). The largest float below 2^63 is `9223372036854774784.0`.
- `<reads>` is attached because the declaration has it. It cannot be called from a function with `<computes>`.
- Truncates toward 0 (discards the fractional part). For positive values it is the same as Floor, and for negative values the same as Ceil.

## Notes
- It is `<decides>`, but for a finite value that does not fit in int it causes a runtime error rather than a failure. When large values can arrive, check the range before calling (example: `if (X < 4.0e18, X > -4.0e18, I := Int[X])`. The boundary value itself is unverified as of v44.00).

## Example
```verse
Truncate(X:float)<reads>:int =
    if (X > -9.0e18, X < 9.0e18, I := Int[X]) then I else 0
```
