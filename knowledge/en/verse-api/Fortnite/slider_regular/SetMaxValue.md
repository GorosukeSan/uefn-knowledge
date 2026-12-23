# slider_regular.SetMaxValue

> Summary: Sets the maximum value of the slider, will enforce that the sliders maximum value is always larger than or equal to the minimum value.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Sets the maximum value of the slider, will enforce that the sliders maximum value is always larger than or equal to the minimum value.
SetMaxValue<native><public>(InMaxValue:float):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Set the max to 5 when the value is 8 → set the min to 6 (above the max)` → `max=5.000000 value=8.000000 | min6 min=6.000000 max=6.000000 value=8.000000`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/Colors }

setmaxvalue_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Slider := slider_regular{DefaultMinValue := 0.0, DefaultMaxValue := 10.0, DefaultStepSize := 1.0}
        Slider.SetMaxValue(20.0)
```
