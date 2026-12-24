# Verse.IsAlmostEqual

> Summary: Succeeds when two `float`s differ by no more than a given amount.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## How to use it
A computed `float` may look the same and still not match with `=`; `0.1 + 0.2` does not equal `0.3`. Pass how much difference you accept as the third argument.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

# Whether the door counts as closed: within 0.5 degrees
IsDoorClosed(CurrentDegrees:float, ClosedDegrees:float)<computes><decides>:void =
    IsAlmostEqual[CurrentDegrees, ClosedDegrees, 0.5]
```

## Behavior and notes
- There is no default for the tolerance. Choose one that suits the size of the values: about `1.0` (1 cm) for positions, `0.001` for ratios.
- Leave some room in the tolerance. `IsAlmostEqual[1.0, 1.01, 0.01]` looks like a difference of exactly `0.01`, but rounding error makes it fail.
- It fails if either value is `NaN`, and also for two `Inf` values.
- To check only for near zero, `X.IsAlmostZero[0.001]` is shorter ([float](../float/README.md)).

## Declaration
```verse
# Succeeds if `Val1` and `Val2` are within `AbsoluteTolerance` of each other.
IsAlmostEqual<public>(Val1:float, Val2:float, AbsoluteTolerance:float)<computes><decides><predicts>:void = external {}
```

## Related
- [float](../float/README.md)
- [Pitfalls in comparison, numbers and strings](../../../uefn/01_VerseLanguage/EqualityAndNumericPitfalls.md)
