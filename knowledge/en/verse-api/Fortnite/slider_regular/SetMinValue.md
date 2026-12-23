# slider_regular.SetMinValue

> Summary: Sets the minimum value of the slider, will enforce that the sliders maximum value is always larger than or equal to the minimum value.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Sets the minimum value of the slider, will enforce that the sliders maximum value is always larger than or equal to the minimum value.
SetMinValue<native><public>(InMinValue:float):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Set the minimum to 2 when the value is 1` → `min=2.000000 value=1.000000`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/Colors }

setminvalue_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Slider := slider_regular{DefaultMinValue := 0.0, DefaultMaxValue := 10.0, DefaultStepSize := 1.0}
        Slider.SetMinValue(2.0)
```
