# wildlife_spawner_device.ConsumeEnergyForAll

> Summary: Consumes energy from wildlife by *Energy Consume Amount*.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Consumes energy from wildlife by *Energy Consume Amount*.
ConsumeEnergyForAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Spawn → ConsumeEnergyForAll` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

consumeenergyforall_example := class(creative_device):
    @editable
    Device:wildlife_spawner_device = wildlife_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.ConsumeEnergyForAll()
```
