# timer_device.ResetForAll

> Summary: Resets the timer back to its base time and stops it for all `agent`s.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Resets the timer back to its base time and stops it for all `agent`s.
ResetForAll<public>(Agent:agent):void = external {}

# Resets the timer back to its base time and stops it for all `agent`s.
ResetForAll<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Start → 0.5 seconds → ResetForAll` → `running=9.499107 afterResetForAll=60.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

resetforall_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Device.StartForAll()
        Sleep(1.0)
        Device.ResetForAll()
```
