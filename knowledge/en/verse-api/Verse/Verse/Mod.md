# Verse.Mod

> Summary: Returns the remainder of `X/Y` as defined by Euclidean division, i.e.: * `Mod[X,Y] = X - Quotient(X/Y)*Y` * `0 <= Mod[X,Y] < Abs(Y)` Fails if `Y=0`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@rtfm_always_open
# Returns the remainder of `X/Y` as defined by Euclidean division, i.e.:
# * `Mod[X,Y] = X - Quotient(X/Y)*Y`
# * `0 <= Mod[X,Y] < Abs(Y)`
# Fails if `Y=0`.
Mod<native><public>(X:int, Y:int)<computes><decides><predicts>:int
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Mod[7,3], [-7,3], [7,-3], [1,0]` → `1 2 1 div0=fail`

## Specification
- The sign rule is "the remainder is 0 or more" regardless of the sign of Y. It differs from `%` in C / C++ / C# (follows the sign of X) and from `%` in Python (follows the sign of Y).
- `<computes>` (pure). There is no float version of Mod as of v43.12.

## Notes
- When wrapping an array index (`Mod[I - 1, N]`), the result is never negative, so it can be used directly as an index.
- When used with a positive Y, it is the same as the mathematical mod. With a negative Y, the result differs from a language whose mod "follows the sign of Y" (`Mod[7, -3]` is 1; in Python it is -2).

## Example
```verse
WrapIndex(I:int, N:int)<computes><decides>:int = Mod[I, N]
# WrapIndex[-1, 5] = 4
```
