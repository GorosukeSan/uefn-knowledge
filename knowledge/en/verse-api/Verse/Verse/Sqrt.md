# Verse.Sqrt

> Summary: Returns the square root of `X` if `X >= 0.0`. Returns `NaN` if `X < 0.0`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns the square root of `X` if `X >= 0.0`.
# Returns `NaN` if `X < 0.0`.
Sqrt<native><public>(X:float)<reads><predicts>:float
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Sqrt(9.0), Sqrt(-1.0)` → `3.000000 neg=NaN`

## Specification
- A negative value gives NaN, as with C's `sqrt` (the declaration comment says "Returns `NaN` if `X < 0.0`").

## Notes
- NaN does not cause a failure and flows into later calculations as is. For values that can become something like -1e-17 through rounding error, use `Sqrt(Max(X, 0.0))`.

## Example
```verse
SafeSqrt(X:float)<reads>:float = Sqrt(Max(X, 0.0))
```
