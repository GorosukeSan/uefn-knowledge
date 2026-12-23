# switch_device.GetCurrentResetTime

> Summary: Returns the time, in seconds, before the switch will reset itself to default. Returns -1.0 if *Store State Per Player* is *Yes* or if  there is no active reset timer.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the time, in seconds, before the switch will reset itself to default.
# Returns -1.0 if *Store State Per Player* is *Yes* or if  there is no active reset timer.
GetCurrentResetTime<public>():float = external {}

# Returns the time, in seconds, before the switch will reset itself to default for *Agent*.
# Returns -1.0 if there is no active reset timer.
GetCurrentResetTime<public>(Agent:agent):float = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetStateResetTime(3) → turn on and GetCurrentResetTime after 0.5 seconds` → `idle=-1.000000 0.5sAfterOn=2.499093 agent=2.499093`
<!-- CHK:BEGIN -->

## Notes
- Returned -1.0 when it was not turned on.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getcurrentresettime_example := class(creative_device):
    @editable
    Device:switch_device = switch_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetStateResetTime(3.0)
        Device.SetState(true)
        Sleep(0.5)
        Print("戻るまで {Device.GetCurrentResetTime()} 秒")
```
