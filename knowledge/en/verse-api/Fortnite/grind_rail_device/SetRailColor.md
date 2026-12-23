# grind_rail_device.SetRailColor

> Summary: Sets the color of the Grind Rail.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the color of the Grind Rail.
SetRailColor<public>(Color:color):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# グラインドレールの色を変える。
setrailcolor_example := class(creative_device):
    @editable
    Rail:grind_rail_device = grind_rail_device{}

    OnBegin<override>()<suspends>:void =
        Rail.SetRailColor(NamedColors.Orange)
```
