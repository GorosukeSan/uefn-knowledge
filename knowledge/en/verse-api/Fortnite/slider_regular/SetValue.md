# slider_regular.SetValue

> Summary: Sets the value of the slider, will clamp the value to be within the sliders minimum and maximum value.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Sets the value of the slider, will clamp the value to be within the sliders minimum and maximum value.
SetValue<native><public>(InValue:float):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v43.12: `slider_regular (not added to the screen): SetValue(5) / SetValue(50) with range 0 to 10 and step 2` → `min=0.000000 max=10.000000 step=2.000000 set5=5.000000 set50=10.000000`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/Colors }
using { /UnrealEngine.com/Temporary/Diagnostics }

setvalue_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Slider := slider_regular{DefaultMinValue := 0.0, DefaultMaxValue := 10.0, DefaultStepSize := 1.0}
        Slider.SetValue(5.0)
        Print("Current value {Slider.GetValue()}")
```
