# timer_device.Reset

> Summary: Resets the timer back to its base time and stops it for `Agent`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Resets the timer back to its base time and stops it for `Agent`.
(/Fortnite.com/Devices/timer_device:)Reset<public>(Agent:agent):void = external {}

# Resets the timer back to its base time and stops it.
(/Fortnite.com/Devices/timer_device:)Reset<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Start → 0.5 seconds → Reset → after 0.3 seconds` → `running=9.499091 afterReset=60.000000 0.3sLater=60.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

reset_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Device.Start()
        Sleep(1.0)
        Device.Reset()
        Print("リセット後 {Device.GetActiveDuration()}")
```
