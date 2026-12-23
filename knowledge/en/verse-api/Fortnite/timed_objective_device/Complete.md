# timed_objective_device.Complete

> Summary: Completes the objective with `Agent` acting as the user the interacted this device.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Completes the objective with `Agent` acting as the user the interacted this device.
Complete<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `Begin → Pause → Resume → Hide → Show → Restart → Complete → Begin → End → Disable → Begin → Enable. Running totals of events` → `| begin: began=1 ended=0 paused=0 resumed=0 restart=0 comp=0 | pause: began=1 ended=0 paused=1 resumed=0 restart=0 comp=0 | resume: began=1 ended=0 paused=1 resumed=1 restart=0 comp=0 | hide: began=1 ended=0 paused=1 resumed=1 restart=0 comp=0 | show: began=1 ended=0 paused=1 resumed=1 restart=0 comp=0 | restart: began=1 ended=0 paused=1 resumed=1 restart=0 comp=0 | complete: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 | begin2: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 | end: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 | disable: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 | beginOff: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 | enable: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 | end2: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 `
- Partially verified (v44.00, in the editor): after Complete, calling Begin or End did not fire BeganEvent or EndedEvent (default settings, within the same round).

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

complete_example := class(creative_device):
    @editable
    Device:timed_objective_device = timed_objective_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Device.Complete(Agent)
```
