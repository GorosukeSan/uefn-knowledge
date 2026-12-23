# Inf

> Summary: `Inf` is the float constant for positive infinity and `-Inf` the negative one. It arises from division by zero or overflow. It can be compared, but converting it with `Int[]` and similar fails.
> Applies to: UEFN v44.00 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
Best:float = Inf
Worst:float = -Inf
```

## Rules
- `1.0 / 0.0` or `1.0e308 * 10.0` also give Inf (no error).
- `X:int = Inf` is V3510. The constant and arithmetic work in `<computes>`.
- `Inf = Inf` and `Inf > 1.7976931348623157e308` succeed; `Inf < NaN` fails.
- `Inf + 1.0` is Inf, `1.0 / Inf` is 0.0. `Inf - Inf`, `Inf * 0.0`, `Inf / Inf` and `0 * Inf` are NaN ([NaN](NaN.md)).
- `Int[]` `Floor[]` `Ceil[]` `Round[]` fail on Inf (not a runtime error; a too large finite value is a runtime error).
- Test finiteness with `X.IsFinite[]` (`IsFinite[X]` is V3506).
- `Max` / `Min` / `Abs` / `Sqrt` treat it as an ordinary value. `Clamp(Inf, 0.0, 1.0)` is 1.0.
- `1.0 / -0.0` is also `+Inf`; write `-Inf` for negative infinity ([float](float.md)).

## Observed behaviour
- `Verified` (v44.00): `{Inf}` prints `Inf`, `Inf - Inf` is `NaN`, `Int[Inf]` fails, `Clamp(-Inf, 0.0, 1.0)` is 0.0.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

inf_demo_device := class(creative_device):
    # Uses Inf as a sentinel; stays Inf when empty
    MinOf(Values:[]float)<transacts>:float =
        var Best:float = Inf
        for (X : Values):
            set Best = Min(Best, X)
        Best

    OnBegin<override>()<suspends>:void =
        Result := MinOf(array{3.0, -1.0})
        if (Result.IsFinite[]):
            Print("min={Result}")
```

## Common mistakes
- Using it as an int sentinel; int has no infinity, use `?int` ([option](option.md)).
- Making `-Inf` with `1.0 / -0.0`.

## Related
[NaN](NaN.md) / [float](float.md) / [int](int.md) / [option](option.md)
