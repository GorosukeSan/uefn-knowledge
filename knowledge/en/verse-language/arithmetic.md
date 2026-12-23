# Arithmetic

> Summary: Arithmetic works on operands of the same type; only `*` mixes int and float. `int / int` yields a rational (fails on division by zero), `float / float` never fails. There is no `%`, `^` or `++`; use `Mod[]` and `Quotient[]`.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
| Expression | Result type / error |
|---|---|
| int `+ - *` | int |
| `int / int` | rational, failable ([rational](rational.md)) |
| float `+ - * /` | float (`/` does not fail either) |
| `int * float`, `float * int` | float |
| `int + float`, `int - float`, `float / int`, `int / float` | V3509 |
| `1 + 2 * 1.5` | V3509 (`2 * 1.5` is a float) |
| `2 * 3 * 1.5` | Compiles (9.0) |
| `-X`, `+X`, `--3` | Compile |
| `7 % 3`, `2 ^ 3`, `set X++` | V3100 |
| `set X += 1`, `-=`, `*=` (int), `+= -= *= /=` (float) | Compile |
| `set X /= 2` (X is int) | V3509 |
| `set F += 2` (F is float), `set I *= 2.0` (I is int) | V3509 |
| `X += 1` without `set` | V3100 |
| `set S += "b"`, `set A += array{2}` | Compile |

## Rules
- Precedence follows mathematics (unary `-` > `* /` > `+ -`, left to right). Both `3 - -2` and `3--2` are 5.
- The operators work in `<computes>` functions. Compound assignment does not, even on a local `var` (V3512).
- A compound assignment made in a failure context is rolled back if the context fails.
- int does not overflow ([int](int.md)); float overflows to Inf ([Inf](Inf.md)).
- There is no int-to-float function (as of v44.10). Convert with `I * 1.0`.
- `X / 2` is a rational. For an integer half use `Floor(X / 2)` or `Quotient[X, 2]`; they can round differently for negative operands (`Quotient[7, -2]` is -3).
- `Mod[-7, 3]` is 2 (`Mod` is never negative), `Quotient[-7, 3]` is -3. `Mod[1, 0]` and `Quotient[1, 0]` fail.
- For your own types you can define `operator'+'` or `prefix'-'` as module-level functions. Defining `+` does not enable `set X += Y` (V3509), and comparison operators cannot be defined (V3514) ([overload rules](../uefn/01_VerseLanguage/OverloadRules.md)).

## Observed behaviour
- `Verified` (v44.00): `-2 * 3 + 10 - 2 - 3` is -1 and `-7.0 / 2.0` is -3.5, same as in the standalone runtime.
- `Verified` (v44.10): user-defined `+` and unary `-` behave as expected.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

score_math_device := class(creative_device):
    # Multiply the int by a float rate first, then add
    AddScaled(Base:float, Seconds:int, Rate:float)<computes>:float =
        Base + Seconds * Rate

    OnBegin<override>()<suspends>:void =
        Total := AddScaled(10.0, 3, 1.5)
        Print("total={Total}")
        # Integer half
        if (Half := Quotient[7, 2]):
            Print("half={Half}")
```

## Common mistakes
- Adding an int to a float directly (V3509); multiply by `1.0` first.
- Treating `int / int` as an int.
- Writing `+=` without `set`.

## Related
[rational](rational.md) / [comparison](comparison.md) / [int](int.md) / [float](float.md) / [set](set.md) / [OverloadRules](../uefn/01_VerseLanguage/OverloadRules.md)
