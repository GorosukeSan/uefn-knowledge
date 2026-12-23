# timer_device.Pause

> Summary: Pauses the timer for `Agent`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Pauses the timer for `Agent`.
Pause<public>(Agent:agent):void = external {}

# Pauses the timer.
Pause<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Start → 0.5 seconds → Pause → another 0.5 seconds` → `atPause=9.499087 0.5sLater=9.499087`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

pause_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Device.Start()
        Sleep(2.0)
        Device.Pause()
        Print("止めた時点の残り {Device.GetActiveDuration()}")
```
