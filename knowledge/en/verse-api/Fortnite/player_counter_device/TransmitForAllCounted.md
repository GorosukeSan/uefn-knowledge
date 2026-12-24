# player_counter_device.TransmitForAllCounted

> Summary: Triggers `CountedEvent` for all `agent`s currently being counted.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Triggers `CountedEvent` for all `agent`s currently being counted.
TransmitForAllCounted<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Register(P) → subscribe to CountedEvent and TransmitForAllCounted` → `countedEvents=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

transmitforallcounted_example := class(creative_device):
    @editable
    Device:player_counter_device = player_counter_device{}

    OnBegin<override>()<suspends>:void =
        # Sends CountedEvent again for each counted player.
        Device.TransmitForAllCounted()
```
