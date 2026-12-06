# Verse.Log

> Summary: Returns the base `B` logarithm of `X`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Returns the base `B` logarithm of `X`.
Log<public>(B:float, X:float)<reads>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Log(10,1000), Log(2,8)` → `3.000000 3.000000`

## Specification
```verse
Log<public>(B:float, X:float)<reads><predicts>:float :=
    return Ln(X) / Ln(B)
```
- It does not fail. Exceptional values are the same as the results of Ln and float division: `Log(1.0, 5.0) = Inf` (division by 0), `Log(1.0, 1.0) = NaN` (0/0), `Log(10.0, 0.0) = -Inf`, `Log(-2.0, 8.0) = NaN`, `Log(0.0, 8.0) = 0` (÷ -Inf; -0 is displayed as 0).
- `<reads>` comes from Ln.

## Notes
- When using `Floor[Log(10.0, X)]` to count digits, the result can be 1 smaller at exact powers of 10. Count the digits of an integer by dividing by 10 while keeping it as int, or add a small value to the result before Floor.
- The argument order is `Log(base, value)`.

## Example
```verse
Log10(X:float)<reads>:float = Log(10.0, X)
```
