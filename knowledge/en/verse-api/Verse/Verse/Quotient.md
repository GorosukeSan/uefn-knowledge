# Verse.Quotient

> Summary: Returns the quotient `X/Y` as defined by Euclidean division, i.e.: * `Quotient[X/Y] = Floor[X/Y]` when `Y > 0` * `Quotient[X/Y] = Ceil[X/Y]` when `Y < 0` * `Quotient[X/Y] * Y + Mod[X,Y] = X` Fails if `Y = 0`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@rtfm_always_open
# Returns the quotient `X/Y` as defined by Euclidean division, i.e.:
# * `Quotient[X/Y] = Floor[X/Y]` when `Y > 0`
# * `Quotient[X/Y] = Ceil[X/Y]` when `Y < 0`
# * `Quotient[X/Y] * Y + Mod[X,Y] = X`
# Fails if `Y = 0`.
Quotient<native><public>(X:int, Y:int)<computes><decides><predicts>:int
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Quotient[7,2], [-7,2], [1,0]` → `3 -4 div0=fail`

## Specification
- `Quotient[X, Y] * Y + Mod[X, Y] = X` always holds.

## Notes
- It differs from integer division in other languages (toward 0; `-7 / 3 = -2`) for a negative X (Verse gives `-3`).
- Verse's `X / Y` (between ints) returns a rational number, not an int, and fails when dividing by 0. If you want an int, use `Floor(X / Y)`, `Ceil(X / Y)` or Quotient (→ [Floor](Floor.md)). It is `Floor(7 / -3) = -3` but `Quotient[7, -3] = -2`, and the result differs for negative Y.

## Example
```verse
# 秒を「分」と「秒」に分ける
SplitSeconds(S:int)<computes><decides>:tuple(int, int) = (Quotient[S, 60], Mod[S, 60])
```
