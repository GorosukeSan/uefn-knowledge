# timer_device.ClearPersistenceDataForAll

> Summary: Clears this device's saved data for all `agent`s.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Clears this device's saved data for all `agent`s.
ClearPersistenceDataForAll<public>(Agent:agent):void = external {}

# Clears this device's saved data for all `agent`s.
ClearPersistenceDataForAll<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

clearpersistencedataforall_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Device.ClearPersistenceDataForAll()
```
