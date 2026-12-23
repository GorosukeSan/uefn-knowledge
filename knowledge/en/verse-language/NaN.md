# NaN (not-a-number float)

> Summary: Verse folds all NaNs into one value, and `NaN = NaN` succeeds (the opposite of IEEE). `<` and `>` fail. `Max` / `Min` / `Clamp` return NaN. Test with `X = NaN`.
> Applies to: UEFN v44.00 | Confidence: Verified

## Syntax
- `NaN` and `-NaN` are float values. `0.0 / 0.0`, `Inf - Inf`, `Inf * 0.0` and `Sqrt(-1.0)` also produce NaN (without failing).
- `X = NaN` is allowed even in a `<computes>` function.

## Rules
| Expression | Result |
|---|---|
| `NaN = NaN` / `NaN <> NaN` | succeeds / fails |
| `0.0/0.0 = Inf - Inf` | succeeds (the same NaN however produced) |
| `NaN <= NaN` / `NaN >= NaN` / `NaN < NaN` | succeeds / succeeds / fails |
| `NaN > Inf` / `NaN < 1.0` / `Inf < NaN` | all fail |
| `"{NaN}"` / `"{-NaN}"` | both `NaN` |
| `Max(NaN, 1.0)` / `Min(1.0, NaN)` / `Clamp(NaN, 0.0, 1.0)` / `Abs(NaN)` | all `NaN` |
| `Int[NaN]` / `Round[NaN]` / `NaN.IsFinite[]` | fail |
| `array{NaN} = array{NaN}`, `option{NaN} = option{NaN}` | succeed |
| `map{NaN => 1}[0.0/0.0]` | found |

## Observed behaviour
The comparisons, printing, functions such as `Max`, failing conversions and map keys above gave the same results in a UEFN live session (v44.00, VerseVM) (Verified).

## Samples
(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }

# Replace NaN with 0.0
OrZero(X:float)<computes>:float =
    if (X = NaN) then 0.0 else X

Run()<transacts>:void =
    Print("{OrZero(0.0 / 0.0)}")
```

## Common mistakes
- Detecting NaN with `X <> X` as in other languages (it always fails).
- Treating a failed `X.IsFinite[]` as NaN (±Inf fails too).
- Structs and arrays containing NaN compare equal, so comparison does not reveal a broken calculation.
- `Max` / `Min` / `Clamp` pass NaN through; filter it first if the input can be NaN.

## Related
- [float](float.md) / [Inf](Inf.md) / [comparison](comparison.md)
