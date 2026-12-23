# player_counter_device.TransmitForAllCounted

> Summary: Triggers `CountedEvent` for all `agent`s currently being counted.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Triggers `CountedEvent` for all `agent`s currently being counted.
TransmitForAllCounted<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Register(P) → subscribe to CountedEvent and TransmitForAllCounted` → `countedEvents=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

transmitforallcounted_example := class(creative_device):
    @editable
    Device:player_counter_device = player_counter_device{}

    OnBegin<override>()<suspends>:void =
        # 数えている人ごとに CountedEvent を出し直す。
        Device.TransmitForAllCounted()
```
