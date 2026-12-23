# timer_device.SetLapTimeForAll

> Summary: Sets the lap time indicator for all `agent`s.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the lap time indicator for all `agent`s.
SetLapTimeForAll<public>(Agent:agent):void = external {}

# Sets the lap time indicator for all `agent`s.
SetLapTimeForAll<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Start → SetLapTimeForAll()` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setlaptimeforall_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Device.StartForAll()
        Sleep(1.0)
        Device.SetLapTimeForAll()
```
