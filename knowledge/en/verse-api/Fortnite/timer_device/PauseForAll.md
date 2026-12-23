# timer_device.PauseForAll

> Summary: Pauses the timer for all `agent`s.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Pauses the timer for all `agent`s.
PauseForAll<public>(Agent:agent):void = external {}

# Pauses the timer for all `agent`s.
PauseForAll<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Start → PauseForAll → after 0.5 seconds` → `atPause=9.699456 0.5sLater=9.699456`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

pauseforall_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Device.StartForAll()
        Sleep(2.0)
        Device.PauseForAll()
```
