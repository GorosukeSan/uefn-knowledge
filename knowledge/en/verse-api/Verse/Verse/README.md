# Verse (module-level functions and values)

> Summary: The functions you use most in Verse: math, strings, time and events. You can use them without a `using`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## From float to int
There are four functions, and they differ for `.5` and for negative numbers. To turn a computed value back into an integer, [Round](Round.md) is the safe choice because small errors do not affect it.

| Function | Direction | 1.7 | -1.7 | 2.5 |
| --- | --- | --- | --- | --- |
| [Round](Round.md) | Nearest. Exact halves go to the even number | 2 | -2 | 2 |
| [Floor](Floor.md) | Down | 1 | -2 | 2 |
| `Ceil` | Up | 2 | -1 | 3 |
| [Int](Int.md) | Toward 0 | 1 | -1 | 2 |

Use `Ceil` when any remainder adds one more, such as the number of pages for ten items each. All four are called with `[]` and fail for `NaN` and `Inf`. They are also `<reads>` functions, so you cannot call them from a `<computes>` function. Make the caller `<reads>` or `<transacts>`.

## Dividing integers
Dividing two `int`s with `/` gives a `rational`, not an `int`. For an integer, wrap it in `Floor(A / B)` or `Ceil(A / B)`. [Mod](Mod.md) gives the remainder.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

# Turns 125 seconds into "2:05"
FormatTime(TotalSeconds:int)<computes><decides>:string =
    Minutes := Floor(TotalSeconds / 60)
    Seconds := Mod[TotalSeconds, 60]
    Zero := if (Seconds < 10) then "0" else ""
    "{Minutes}:{Zero}{Seconds}"
```

Dividing by 0 fails, so write it inside an `if` or a `<decides>` function. `Quotient[A, B]` also returns the quotient. It equals `Floor(A / B)` for a positive divisor and only differs for a negative one.

## Ranges and interpolation
| Function | What it does |
| --- | --- |
| [Clamp](Clamp.md) | Keeps a value within a range |
| `Min`, `Max` | Return the smaller or larger of two. For an array, go through it with a `for` |
| [Lerp](Lerp.md) | Takes a point between two values by ratio |
| `Abs` | Returns the absolute value |
| `Sgn` | Returns just the sign: `-1`, `0` or `1` |
| [IsAlmostEqual](IsAlmostEqual.md) | Checks whether two `float`s are nearly equal |

`Min` and `Max` return `NaN` if either argument is `NaN`.

## Angles and trigonometry
Angles are in radians. Convert from degrees with `Degrees * PiFloat / 180.0`. This places points in a circle.

(type-checked, v44.10)
```verse
using { /Verse.org/SpatialMath }

# Places Count points evenly on a circle
MakeCirclePoints(Count:int, Radius:float)<transacts>:[]vector3 =
    for (Index := 0..Count - 1):
        Angle := 2.0 * PiFloat * Index / (Count * 1.0)
        vector3{Forward := Radius * Cos(Angle), Left := Radius * Sin(Angle)}
```

| Function | What it does |
| --- | --- |
| `Sin`, `Cos`, `Tan` | Take an angle in radians |
| `ArcSin`, `ArcCos` | The inverses. Values outside -1 to 1 give the answer at the nearest end, not `NaN` (v44.00). If the input might be `NaN`, check it with `IsFinite[]` first |
| [ArcTan](ArcTan.md) | Inverse tangent. `ArcTan(Y, X)` gives the direction of a point all the way around |
| `Sinh`, `Cosh`, `Tanh` | Hyperbolic functions. `Tanh` is handy for squeezing any value into -1 to 1 |
| `ArSinh`, `ArCosh`, `ArTanh` | Their inverses. They return `NaN` where there is no answer |

Rounding error keeps `Sin(PiFloat)` from being exactly `0.0`. Test for 0 with `IsAlmostZero[]`.

## Powers, roots and logarithms
| Function | What it does |
| --- | --- |
| [Pow](Pow.md) | Raises to a power. Takes `float` only |
| `Sqrt` | Square root. A negative number gives `NaN` rather than failing. If error could push the value slightly below 0, write `Sqrt(Max(X, 0.0))` |
| `Exp`, `Ln` | Power of e and natural logarithm. `Ln(0.0)` is `-Inf`, and a negative number gives `NaN` |
| `Log` | Logarithm with a base. The base comes first, as in `Log(10.0, 1000.0)` |

Rounding error makes `Log(10.0, 1000.0)` slightly less than 3, so `Floor[]` gives 2. To count digits, use `Round[]` or keep dividing the `int` by 10.

## Strings and messages
| Function | What it does |
| --- | --- |
| `Print` | Writes to the screen and the log. `?Duration` sets the seconds and `?Color` the color |
| [ToString](ToString.md) | Turns a number into a string, the same as writing `"{Value}"` |
| [Join](Join.md) | Connects an array with a separator |
| [Localize](Localize.md) | Turns a `message` into a string in the current language |
| [ToDiagnostic](ToDiagnostic.md) | Makes any value printable to the log |

## Events, results, arrays and more
| Function | What it does |
| --- | --- |
| [event](event.md) | An event that carries no value. Create it with `event(){}` |
| `listenable()`, `subscribable()` | Short forms of [listenable](../listenable/README.md) and [subscribable](../subscribable/README.md) that carry no value |
| `MakeProxyListenable` | Wraps an event so others can only receive it. See [proxy_listenable](../proxy_listenable/README.md) |
| `MakeSuccess`, `MakeError` | Make a [result](../result/README.md) |
| `Concatenate` | Joins an array of arrays into one |
| `MakeClassifiableSubset` | Makes a set you can ask by type. `@experimental`, so not usable in a published island. See [classifiable_subset](../classifiable_subset/README.md) |
| [GetSecondsSinceEpoch](GetSecondsSinceEpoch.md) | Real-world time. Use it to tell whether the date has changed |
| [Err](Err.md) | Stops with a runtime error |

## Values
| Name | Type | Description |
| --- | --- | --- |
| `PiFloat` | `float` | Pi |
| `SecondsSinceEpochClock` | `clock` | A [clock](../clock/README.md) that returns the same time as `GetSecondsSinceEpoch` |

## Related
- [float](../float/README.md)
- [Pitfalls in comparison, numbers and strings](../../../uefn/01_VerseLanguage/EqualityAndNumericPitfalls.md)
