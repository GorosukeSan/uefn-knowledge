# Verse.Min

> Summary: Returns the minimum of `X` and `Y`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Returns the minimum of `X` and `Y`.
Min<public>(X:int, Y:int)<computes><predicts>:int = external {}

# Returns the minimum of `X` and `Y` unless either are `NaN`.
# Returns `NaN` if either `X` or `Y` are `NaN`.
Min<public>(X:float, Y:float)<computes><predicts>:float = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<computes>`: pure computation

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Min(3,-2), Min(1.5,2.5), Min(NaN,1.0)` → `-2 1.500000 nan=NaN`

## Specification
```verse
Min<public>(X:int, Y:int)<computes><predicts>:int = (X < Y) or Y
Max<public>(X:int, Y:int)<computes><predicts>:int = (X > Y) or Y
Min<public>(X:float, Y:float)<computes><predicts>:float := (X <= Y) or (X = NaN) or Y
Max<public>(X:float, Y:float)<computes><predicts>:float := (X > Y) or (X = NaN) or Y
```
- If X is NaN, `X = NaN` holds and X (NaN) is returned. If Y is NaN, the comparison is false and Y (NaN) is returned. In Verse, `NaN = NaN` holds (→ [float](../float/README.md)).
- There are only two arguments. There is no function to take the minimum of an array as of v43.12 (loop over it yourself with `for`).

## Notes
- Unlike C++ `std::min` / `fmin`, it does not ignore NaN (`fmin(NaN, 1) = 1`, but Verse gives NaN).

## Example
```verse
# 上限 100 に抑える（NaN はそのまま NaN）
CapAt100(X:float)<computes>:float = Min(X, 100.0)
```
