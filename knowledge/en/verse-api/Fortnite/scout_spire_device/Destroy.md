# scout_spire_device.Destroy

> Summary: Sets the Spire's health to zero, destroying it. *  Does nothing if the Spire has not spawned or is already destroyed.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the Spire's health to zero, destroying it.
# *  Does nothing if the Spire has not spawned or is already destroyed.
Destroy<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

destroy_example := class(creative_device):
    @editable
    Device:scout_spire_device = scout_spire_device{}

    OnBegin<override>()<suspends>:void =
        Device.Destroy()
```
