# scout_spire_device.Reset

> Summary: Resets the Spire to its initial state.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Resets the Spire to its initial state.
(/Fortnite.com/Devices/has_spire_functionality:)Reset<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

reset_example := class(creative_device):
    @editable
    Device:scout_spire_device = scout_spire_device{}

    OnBegin<override>()<suspends>:void =
        Device.Reset()
```
