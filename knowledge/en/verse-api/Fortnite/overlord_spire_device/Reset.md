# overlord_spire_device.Reset

> Summary: Resets the Spire to its initial state.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Resets the Spire to its initial state.
(/Fortnite.com/Devices/has_spire_functionality:)Reset<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Halve Health and Reset → state` → `health 3000.000000 -> set half 1500.000000 -> afterReset: spawned=0 activated=0 destroyed=0 enabled=1 health=3000.000000/3000.000000`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

reset_example := class(creative_device):
    @editable
    Device:overlord_spire_device = overlord_spire_device{}

    OnBegin<override>()<suspends>:void =
        Device.Reset()
```
