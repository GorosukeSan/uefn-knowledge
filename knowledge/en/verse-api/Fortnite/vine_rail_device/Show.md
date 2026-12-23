# vine_rail_device.Show

> Summary: Make this track visible.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Make this track visible.
Show<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

show_example := class(creative_device):
    @editable
    Device:vine_rail_device = vine_rail_device{}

    OnBegin<override>()<suspends>:void =
        Device.Show()
```
