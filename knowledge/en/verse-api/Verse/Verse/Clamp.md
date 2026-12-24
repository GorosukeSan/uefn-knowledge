# Verse.Clamp

> Summary: Keeps a value within a range. There is one version for `int` and one for `float`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## How to use it
Use it to keep health between 0 and the maximum, or a ratio between 0 and 1.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

shield_gauge := class:
    MaxShield:float = 100.0
    var Shield:float = 50.0

    # Positive to heal, negative for damage
    Add(Amount:float):void =
        set Shield = Clamp(Shield + Amount, 0.0, MaxShield)

    GetRatio()<transacts>:float =
        Clamp(Shield / MaxShield, 0.0, 1.0)
```

## Behavior and notes
- The two ends of the range can be in either order. `Clamp(5, 3, 0)` is `3`.
- Do not count on it to bring `NaN` back into the range. If a value can become `NaN`, for example through a division by zero, check it with `IsFinite[]` first.

## Declaration
```verse
# Constrains the value of `Val` between `A` and `B`. Robustly handles different argument orderings.
# Returns the median of `Val`, `A`, and `B`, such that comparisons with `NaN` operate as if `NaN > +Inf`.
Clamp<public>(Val:float, A:float, B:float)<computes><predicts>:float = external {}

@rtfm_always_open
# Constrains the value of `Val` between `A` and `B`. Robustly handles different argument orderings.
# Returns the median of `Val`, `A`, and `B`.
Clamp<native><public>(Val:int, A:int, B:int)<computes><predicts>:int
```

## Related
- [Lerp](Lerp.md)
- [float](../float/README.md)
