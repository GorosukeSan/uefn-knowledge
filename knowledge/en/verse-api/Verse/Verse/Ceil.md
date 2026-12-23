# Verse.Ceil

> Summary: Returns the smallest `int` that is greater than or equal to `Val`. Fails if `not IsFinite(Val)`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Returns the smallest `int` that is greater than or equal to `Val`.
# Fails if `not IsFinite(Val)`.
Ceil<native><public>(Val:float)<decides><reads><predicts>:int
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Ceil[1.2], Ceil[-1.2], NaN, infinity` → `2,-1,nan:fail,inf:fail`

## Specification
- `GetIntegerOrRuntimeError`: if the rounded value is `>= 2^63` or `< -2^63`, a runtime error `ErrRuntime_IntegerBoundsExceeded` occurs (not a failure; it stops even inside `if`). If it is in range, it becomes int64. Ceil / Floor / Round / Int all behave the same way.
- Accepted range: the rounded result is `-9223372036854775808` (-2^63) or more and below `9223372036854775808.0` (2^63). The largest float below 2^63 is `9223372036854774784.0`.
- `<reads>` is attached because the declaration has it. It cannot be called from a function with `<computes>`.
- There is also a built-in `Ceil` that takes a rational (`int / int`) (`Ceil(7/2) = 4`; call it with parentheses; → [Floor](Floor.md)).

## Notes
- A finite value out of range does not make `<decides>` fail; it stops with a runtime error (common to Ceil / Floor / Round / Int; Partially verified (in the editor, Int only)). When large values may arrive, check the range first, as in `X > -9.0e18, X < 9.0e18`, before calling.
- `Ceil[-0.5]` is 0 (it does not become -0; int has no -0).

## Example
```verse
using { /Verse.org/Simulation }

PagesFor(ItemCount:int, PerPage:int)<decides><transacts>:int =
    # 端数は切り上げる
    Ceil[ItemCount * 1.0 / (PerPage * 1.0)]
```
