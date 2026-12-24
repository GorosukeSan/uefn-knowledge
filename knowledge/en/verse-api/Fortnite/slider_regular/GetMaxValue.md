# slider_regular.GetMaxValue

> Summary: Gets the maximum value of the slider.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Gets the maximum value of the slider.
GetMaxValue<native><public>():float
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `DefaultMaxValue := 42` → `max=42.000000`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/Colors }
using { /UnrealEngine.com/Temporary/Diagnostics }

getmaxvalue_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Slider := slider_regular{DefaultMinValue := 0.0, DefaultMaxValue := 10.0, DefaultStepSize := 1.0}
        Print("Max value {Slider.GetMaxValue()}")
```
