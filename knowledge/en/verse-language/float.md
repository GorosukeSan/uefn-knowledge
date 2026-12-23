# float

> Summary: `float` is a 64-bit floating point number, but dividing by zero does not fail and the sign comes from the dividend (dividing by `-0.0` does not flip it), and NaN equals itself. There is no implicit conversion from int.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
1.5        -0.0       1.0e308
1e3        1.5E3      2.5e-3      # an exponent makes it a float even without a point
42f64      1.5f64                 # the only suffix is f64
```

## Rules
### Literals
- `2.0f` is V3109; `1.` and `.5` are V3100.
- A literal above the maximum (`1.0e309`) is V3554; a too small one (`1.0e-400`) is 0.0.
- `X:float = 1` is V3510 (an int does not fit).

### Values
- `9007199254740992.0 + 1.0` is the same value (integers above 2^53 are not all representable).
- `0.1 + 0.2 = 0.3` fails, and results can depend on the order of addition.
- `-0.0 = 0.0` succeeds and `-0.0 < 0.0` fails; they are the same map key.
- Division by zero does not fail. `1.0 / -0.0` is `+Inf` (unlike IEEE); the sign comes from the dividend.
- `ToString(float)` and `"{X}"` are `<reads>`, so they are V3512 in `<computes>`.
- Formatting always uses 6 decimals and no exponent; tiny values and `-0.0` print `0.000000`.

### Converting to and from int
- There is no int-to-float function (as of v44.10); use `I * 1.0`. `I + 0.5` is V3509. Ints above 2^53 lose precision.
- float to int uses `Int[]` `Floor[]` `Ceil[]` `Round[]` (fail for Inf and NaN; outside int64 is a runtime error).
- A comparison such as `I = 3.0` is not a type error; it always fails.

## Observed behaviour
- `Verified` (v44.10): formatting rounds exact halves to even (`{0.0078125}` gives `0.007812`).
- `Verified` (v44.00): dividing by `-0.0` gives `+Inf`; `-0.0 = 0.0` succeeds; `{-0.0}` prints `0.000000`.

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
