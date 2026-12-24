# Verse.Round

> Summary: Rounds a `float` to the nearest `int`. An exact half goes to the even number.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## How to use it
Use it to show a computed value as a whole number, such as a percentage.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

# Completion rate, 0% when there is nothing to do
FormatPercent(Done:int, Total:int)<transacts>:string =
    if (Percent := Round[Done * 100.0 / (Total * 1.0)]):
        "{Percent}%"
    else:
        "0%"
```

An error such as `2.9999999999999996` still becomes `3`, where [Floor](Floor.md) and [Int](Int.md) would give `2`. Use `Round` whenever the result is supposed to be a whole number.

## Behavior and notes
- It differs a little from everyday rounding: `0.5` gives `0`, `1.5` gives `2` and `2.5` gives `2`. To always round halves up, write `Floor[X + 0.5]`.
- It fails for `NaN` and `Inf`.
- For a value too large for `int` (beyond about ±9.2 × 10^18), it does not fail but raises a runtime error that stops Verse. An `if` does not prevent this, so check the range first when values can get that large.

## Declaration
```verse
# Returns `Val` rounded to the nearest `int`. When the fractional part of `Val` is `0.5`, rounds to the nearest *even* `int` (per the IEEE-754 default rounding mode).
# Fails if `not IsFinite(Val)`.
Round<native><public>(Val:float)<decides><reads><predicts>:int
```

## Related
- [Floor](Floor.md)
- [Int](Int.md)
