# Verse.Lerp

> Summary: Takes a value between two others by ratio: `0.0` is the start, `1.0` the end and `0.5` the middle.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## How to use it
This is the basic way to change something like a volume or size over time: turn the elapsed time into a ratio and pass it to `Lerp`.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

# Goes from From to To over Seconds, passing each value to Apply
Animate(From:float, To:float, Seconds:float, Apply:type {_(:float):void})<suspends>:void =
    StartSeconds := GetSimulationElapsedTime()
    loop:
        Elapsed := GetSimulationElapsedTime() - StartSeconds
        if (Elapsed >= Seconds):
            break
        Apply(Lerp(From, To, Elapsed / Seconds))
        Sleep(0.0)
    # Finish at exactly To
    Apply(To)
```

The check for the end comes before the division, so passing `0.0` for `Seconds` goes straight to `To` instead of producing `NaN`.

Run the ratio through a function from [Easing](../Easing/README.md) first for a smoother start and end.

## Behavior and notes
- A ratio outside 0 to 1 keeps going past the ends. `Lerp(0.0, 10.0, 1.5)` is `15.0`. Use `Clamp` on the ratio to stop at the ends.
- All arguments should be finite.
- To go the other way, from a value to a ratio, write `(Value - From) / (To - From)`. There is no function for it (v44.10).

## Declaration
```verse
@vm_no_effect_token
@rtfm_always_open
# Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that all arguments are finite.
# Returns `From*(1 - Parameter) + To*Parameter`.
Lerp<native><public>(From:float, To:float, Parameter:float)<reads><predicts>:float
```

## Related
- [Clamp](Clamp.md)
