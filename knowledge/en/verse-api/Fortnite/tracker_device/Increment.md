# tracker_device.Increment

> Summary: Increases the tracked value by *Amount to Change on Received Signal* for `Agent`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Increases the tracked value by *Amount to Change on Received Signal* for `Agent`.
Increment<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Assign → SetValue(P, 0) → Increment(P) ×2 → GetValue(P)` → `after2Increments=2`
<!-- CHK:BEGIN -->
- v44.00: it has no effect on people who were removed (RemoveFromAll / Remove), and the value stays 1. Assigning again continues from that value.
- v44.00: `AssignToAll → Increment → RemoveFromAll → Increment → Assign → Complete. Running totals of GetValue(P), IsActive, GetActiveAgents and events` → `| start: val=0 active=1 n=1 comp=0 | assignAll: val=0 active=1 n=1 comp=0 | inc: val=1 active=1 n=1 comp=0 | removeAll: val=1 active=0 n=0 comp=0 | incRemoved: val=1 active=0 n=0 comp=0 | assign: val=1 active=1 n=1 comp=0 | remove: val=1 active=0 n=0 comp=0 `

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

increment_example := class(creative_device):
    @editable
    Device:tracker_device = tracker_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # Increases the value by 1 on each press.
        Device.Increment(Agent)
```
