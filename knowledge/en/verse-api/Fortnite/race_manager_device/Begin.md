# race_manager_device.Begin

> Summary: Begins the race.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Begins the race.
Begin<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

begin_example := class(creative_device):
    @editable
    Device:race_manager_device = race_manager_device{}

    OnBegin<override>()<suspends>:void =
        Device.Begin()
```
