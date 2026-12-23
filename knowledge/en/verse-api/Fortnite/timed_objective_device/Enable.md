# timed_objective_device.Enable

> Summary: Enables the objective for `Agent`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Enables the objective for `Agent`.
Enable<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `Begin → Pause → Resume → Hide → Show → Restart → Complete → Begin → End → Disable → Begin → Enable. Running totals of events` → `| begin: began=1 ended=0 paused=0 resumed=0 restart=0 comp=0 | pause: began=1 ended=0 paused=1 resumed=0 restart=0 comp=0 | resume: began=1 ended=0 paused=1 resumed=1 restart=0 comp=0 | hide: began=1 ended=0 paused=1 resumed=1 restart=0 comp=0 | show: began=1 ended=0 paused=1 resumed=1 restart=0 comp=0 | restart: began=1 ended=0 paused=1 resumed=1 restart=0 comp=0 | complete: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 | begin2: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 | end: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 | disable: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 | beginOff: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 | enable: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 | end2: began=1 ended=0 paused=1 resumed=1 restart=0 comp=1 `

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

enable_example := class(creative_device):
    @editable
    Device:timed_objective_device = timed_objective_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人に対して目標を有効にする。
        Device.Enable(Agent)
```
