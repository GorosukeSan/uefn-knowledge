# slider_regular.GetValue

> Summary: Gets the value of the slider.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Gets the value of the slider.
GetValue<native><public>():float
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Create with DefaultValue 3 / 0 to 10 / 0.5 and read it (before showing on screen)` → `value=3.000000 min=0.000000 max=10.000000 step=0.500000`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/Colors }
using { /UnrealEngine.com/Temporary/Diagnostics }

getvalue_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Slider := slider_regular{DefaultMinValue := 0.0, DefaultMaxValue := 10.0, DefaultStepSize := 1.0}
        Print("Current value {Slider.GetValue()}")
```
