# Verse.Floor

> Summary: Rounds a `float` down to an `int`. For negative numbers, that means away from 0.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## How to use it
Use it to count how many full steps have been reached, such as a level from experience points.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

# One level for every 100 experience points
GetLevel(Experience:float)<transacts>:int =
    if (Steps := Floor[Experience / 100.0]):
        Steps + 1
    else:
        1

# Rounds down with integers only
GetPageIndex(ItemIndex:int, ItemsPerPage:int)<computes><decides>:int =
    Floor(ItemIndex / ItemsPerPage)
```

It also works on the division of two `int`s, written with parentheses as `Floor(A / B)`. There it is the `/` that can fail, when `B` is 0.

## Behavior and notes
- `Floor[-1.2]` is `-2`. To go toward 0, use [Int](Int.md).
- A value that error has left just under a whole number comes out one lower. Use [Round](Round.md) for values that are supposed to be whole.
- It fails for `NaN` and `Inf`. A value too large for `int` raises a runtime error instead of failing. [Int](Int.md) shows how to check the range.

## Declaration
```verse
# Returns the largest `int` that is less than or equal to `Val`.
# Fails if `not IsFinite(Val)`.
Floor<native><public>(Val:float)<decides><reads><predicts>:int
```

## Related
- [Round](Round.md)
- [Mod](Mod.md)
