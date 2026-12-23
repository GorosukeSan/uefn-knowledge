# timer_device.ResumeForAll

> Summary: Resumes the timer for all `agent`s.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Resumes the timer for all `agent`s.
ResumeForAll<public>(Agent:agent):void = external {}

# Resumes the timer for all `agent`s.
ResumeForAll<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Start → Pause → ResumeForAll → after 0.5 seconds` → `atPause=9.699455 0.5sAfterResume=9.198566`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

resumeforall_example := class(creative_device):
    @editable
    Device:timer_device = timer_device{}

    OnBegin<override>()<suspends>:void =
        Device.StartForAll()
        Sleep(1.0)
        Device.PauseForAll()
        Sleep(1.0)
        Device.ResumeForAll()
```
