# float

> Summary: `float` is a 64-bit floating point number. There is no implicit conversion from int. Dividing by zero does not fail, and the sign of the result comes from the dividend alone, even for `-0.0`. NaN equals itself.
> Applies to: UEFN v44.10

## Syntax
```verse
1.5        -0.0       1.0e308
1e3        1.5E3      2.5e-3      # an exponent makes it a float even without a point
42f64      1.5f64                 # the only suffix is f64
```

## Rules
### Literals
- `2.0f` is V3109, `2.0f32` is V3552; `1.` and `.5` are V3100.
- A literal above the maximum (`1.0e309`) is V3554; a too small one (`1.0e-400`) is 0.0.
- `X:float = 1` is V3509 (an int does not fit). So are integer literals as arguments: `Sqrt(4)`, `Max(1, 2.0)`.

### Values
- `9007199254740992.0 + 1.0` is the same value (integers above 2^53 are not all representable).
- `0.1 + 0.2 = 0.3` fails, and results can depend on the order of addition. Compare with a tolerance: `Abs(A - B) < 0.0001`.
- Float literals are not allowed in `case` patterns (V3617).
- `-0.0 = 0.0` succeeds and `-0.0 < 0.0` fails; they are the same map key.
- Division by zero does not fail; it gives `Inf` or `-Inf`, and `0.0 / 0.0` is `NaN`. `1.0 / -0.0` is `+Inf` (unlike IEEE); the sign comes from the dividend.
- `ToString(float)` and `"{X}"` are `<reads>`, so they are V3512 in `<computes>`.
- Formatting always uses 6 decimals and no exponent; tiny values and `-0.0` print `0.000000`.

### Converting to and from int
- There is no int-to-float function (as of v44.10); use `I * 1.0`. `I + 0.5` is V3509. Ints above 2^53 lose precision.
- float to int uses `Int[]` `Floor[]` `Ceil[]` `Round[]` (fail for Inf and NaN; outside int64 is a runtime error).
- A comparison such as `I = 3.0` is not a type error; it always fails.

| Value | `Int[]` (toward 0) | `Floor[]` (down) | `Ceil[]` (up) | `Round[]` (nearest) |
|---|---|---|---|---|
| `2.7` | 2 | 2 | 3 | 3 |
| `-2.7` | -2 | -3 | -2 | -3 |
| `2.5` | 2 | 2 | 3 | 2 |
| `3.5` | 3 | 3 | 4 | 4 |
| `-2.5` | -2 | -3 | -2 | -2 |

`Round[]` sends exact halves to the even integer. To always round halves up, write `Floor[X + 0.5]`.

### Comparing special values
| Comparison | Result |
|---|---|
| `Inf = Inf`, `Inf <= Inf`, `-Inf < Inf` | Succeeds |
| `NaN = NaN`, `NaN <= NaN`, `NaN >= NaN` | Succeeds |
| `NaN <> 1.0` | Succeeds |
| `<`, `<=`, `>`, `>=` between `NaN` and any other value | Fails |

When X may be NaN, `not (X < 1.0)` and `X >= 1.0` differ: for NaN the first succeeds and the second fails.

## Observed behaviour
- v44.10: formatting rounds exact halves to even (`{0.0078125}` gives `0.007812`).
- v44.00: dividing by `-0.0` gives `+Inf`; `-0.0 = 0.0` succeeds; `{-0.0}` prints `0.000000`.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

float_demo_device := class(creative_device):
    # Convert ints with * 1.0
    Average(Sum:int, Count:int)<computes><decides>:float =
        Count > 0
        (Sum * 1.0) / (Count * 1.0)

    OnBegin<override>()<suspends>:void =
        if (Value := Average[7, 2]):
            Print("average={Value}")
```

## Common mistakes
- Comparing values by their printed strings (rounded to 6 decimals).
- Expecting `-Inf` from dividing by `-0.0`.
- Adding an int directly.

## Related
[Inf](Inf.md) / [NaN](NaN.md) / [int](int.md) / [arithmetic](arithmetic.md) / [comparison](comparison.md) / [rational](rational.md)
