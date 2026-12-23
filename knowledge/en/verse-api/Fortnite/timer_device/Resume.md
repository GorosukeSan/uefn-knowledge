# timer_device.Resume

> Summary: Resumes the timer for `Agent`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Resumes the timer for `Agent`.
Resume<public>(Agent:agent):void = external {}

# Resumes the timer.
Resume<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Start → Pause → Resume → after 0.5 seconds` → `atPause=9.699452 0.5sAfterResume=9.198540`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

resume_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Device.Start()
        Sleep(1.0)
        Device.Pause()
        Sleep(1.0)
        Device.Resume()
```
