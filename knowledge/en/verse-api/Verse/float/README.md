# float

> Summary: The built-in type for decimal numbers. Dividing by zero is not an error; the calculation goes on with `Inf` or `NaN`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## When to use it
Use it for time, distance and ratios. Count things such as items and score in [int](../../../verse-language/int.md), which has no rounding error. The basics are on the [language page for float](../../../verse-language/float.md); this page covers where values go wrong and how to stop it.

## How to use it
Before you display the result of a division or turn it into an `int`, check that it is finite with `IsFinite[]`.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

accuracy_counter := class:
    var Shots:int = 0
    var Hits:int = 0

    # Hit rate, or 0 before the first shot
    GetRate()<transacts>:float =
        Rate := (Hits * 1.0) / (Shots * 1.0)
        if (Value := Rate.IsFinite[]):
            Value
        else:
            0.0
```

With no shots fired yet, `0.0 / 0.0` is `NaN`. `IsFinite[]` returns the value when it is finite and fails for `NaN` and `Inf`, which is where the 0 comes in. Only division between two `int` values fails on zero; `float` division carries on silently.

## Conversion
From `int` to `float`, multiply: `I * 1.0`. `I + 0.0` does not compile because the types do not match.

From `float` to `int` there are four functions, and they differ on `.5` and on negative numbers. All of them fail for `NaN` and `Inf`.

| Function | Direction | 1.7 | -1.7 | 2.5 |
| --- | --- | --- | --- | --- |
| [Round](../Verse/Round.md) | Nearest; exactly half goes to the even one | 2 | -2 | 2 |
| [Floor](../Verse/Floor.md) | Down | 1 | -2 | 2 |
| `Ceil` | Up | 2 | -1 | 3 |
| [Int](../Verse/Int.md) | Toward zero | 1 | -1 | 2 |

## Behavior and notes
- `1.0 / 0.0` is `Inf` and `0.0 / 0.0` is `NaN`. Results that are too large also become `Inf` (v44.00).
- Test for `NaN` with `X = NaN`. In Verse `NaN = NaN` holds, so the `X <> X` trick from other languages never finds it. Comparing `NaN` with `<` or `>` fails both ways.
- Comparing computed values with `=` misses because of rounding error. Use `X.IsAlmostZero[0.001]` for "close to 0" and [IsAlmostEqual](../Verse/IsAlmostEqual.md) for "close to each other". The last argument is the allowed difference, and a difference of exactly that size succeeds.
- Many functions return `NaN` or `Inf` instead of failing for inputs they cannot handle, such as `Sqrt(-1.0)` or `Ln(0.0)`. They are listed in the [Verse module](../Verse/README.md).
- `-0.0` and `0.0` are equal and print the same.

## Functions
| Function | Description |
| --- | --- |
| `IsFinite` (extension) | Returns the value if it is finite, and fails for `NaN` and `Inf` |
| `IsAlmostZero` (extension) | Succeeds if the value is within the given distance of 0. Fails for `NaN` |

## Related
- [float](../../../verse-language/float.md)
- [Pitfalls in comparison, numbers and strings](../../../uefn/01_VerseLanguage/EqualityAndNumericPitfalls.md)
