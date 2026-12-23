# Verse.Max

> Summary: Returns the maximum of `X` and `Y`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Returns the maximum of `X` and `Y`.
Max<public>(X:int, Y:int)<computes><predicts>:int = external {}

# Returns the maximum of `X` and `Y` unless either are `NaN`.
# Returns `NaN` if either `X` or `Y` are `NaN`.
Max<public>(X:float, Y:float)<computes><predicts>:float = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<computes>`: pure computation

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Max(3,-2), Max(1.5,2.5), Max(NaN,1.0)` → `3 2.500000 nan=NaN`

## Specification
```verse
Min<public>(X:int, Y:int)<computes><predicts>:int = (X < Y) or Y
Max<public>(X:int, Y:int)<computes><predicts>:int = (X > Y) or Y
Min<public>(X:float, Y:float)<computes><predicts>:float := (X <= Y) or (X = NaN) or Y
Max<public>(X:float, Y:float)<computes><predicts>:float := (X > Y) or (X = NaN) or Y
```
- If X is NaN, `X = NaN` holds and X (NaN) is returned. If Y is NaN, the comparison is false and Y (NaN) is returned. In Verse, `NaN = NaN` holds (→ [float](../float/README.md)).
- It takes only two arguments. There is no function that takes the maximum of an array as of v43.12 (loop yourself with `for`).

## Notes
- Unlike C++ `std::min` / `fmin`, it does not ignore NaN (`fmin(NaN, 1) = 1`, but Verse gives NaN).

## Example
```verse
# 0 以上に切り上げる（NaN はそのまま NaN）
NonNegative(X:float)<computes>:float = Max(X, 0.0)
```
