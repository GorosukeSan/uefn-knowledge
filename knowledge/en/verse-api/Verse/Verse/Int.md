# Verse.Int

> Summary: Drops the fraction to turn a `float` into an `int`. Both positive and negative numbers go toward 0.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## How to use it
It suits values where positive and negative should be treated alike, such as an offset from the center. With [Floor](Floor.md), `-0.5` becomes `-1` and the two sides of 0 no longer match.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

# Cells from the center: negative left, positive right
GetCellOffset(OffsetCentimeters:float, CellSize:float)<transacts><decides>:int =
    Int[OffsetCentimeters / CellSize]
```

## Behavior and notes
- `Int[1.9]` is `1` and `Int[-1.9]` is `-1` (v44.00).
- It fails for `NaN` and `Inf`.
- For a value that does not fit in an `int`, such as `Int[1.0e30]`, it did not fail even inside an `if`; a runtime error stopped all Verse in the session (v43.12). If large values are possible, check the range first, for example with `X > -9.0e18, X < 9.0e18`.

## Declaration
```verse
# Returns the `int` that equals `Val` without the fractional part.
# Fails if `not IsFinite(val)`.
Int<native><public>(Val:float)<decides><reads><predicts>:int
```

## Related
- [Round](Round.md)
- [Floor](Floor.md)
