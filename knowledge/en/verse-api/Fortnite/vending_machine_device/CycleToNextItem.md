# vending_machine_device.CycleToNextItem

> Summary: Cycles the screen to show the next item.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Cycles the screen to show the next item.
CycleToNextItem<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- v44.00: `CycleToNextItem → SpawnItem → Disable → Enable` → `no error`
- v44.00: `SpawnItem → CycleToNextItem → SpawnItem → Disable → SpawnItem → Enable → SpawnItem. Running total of ItemSpawnedEvent` → `| spawn: item=0 | cycle: item=0 | spawn2: item=0 | off: item=0 | on: item=0 `

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

cycletonextitem_example := class(creative_device):
    @editable
    Device:vending_machine_device = vending_machine_device{}

    OnBegin<override>()<suspends>:void =
        Device.CycleToNextItem()
```
