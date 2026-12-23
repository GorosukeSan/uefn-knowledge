# tracker_device.Assign

> Summary: Assigns the device to `Agent` (and any `agent`s sharing progress).
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Assigns the device to `Agent` (and any `agent`s sharing progress).
Assign<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsActive[P] and the number of GetActiveAgents before and after Assign(P)` → `activeBefore=true afterAssign=true activeAgents=1`
<!-- CHK:BEGIN -->
- Verified (v44.00, in the editor; IsActive, GetActiveAgents and GetValue): `AssignToAll → Increment → RemoveFromAll → Increment → Assign → Complete. Running totals of GetValue(P), IsActive, GetActiveAgents and events` → `| start: val=0 active=1 n=1 comp=0 | assignAll: val=0 active=1 n=1 comp=0 | inc: val=1 active=1 n=1 comp=0 | removeAll: val=1 active=0 n=0 comp=0 | incRemoved: val=1 active=0 n=0 comp=0 | assign: val=1 active=1 n=1 comp=0 | remove: val=1 active=0 n=0 comp=0 `

## Notes
- IsActive[P] was already true before Assign.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

assign_example := class(creative_device):
    @editable
    Device:tracker_device = tracker_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人にトラッカーを割り当てる。
        Device.Assign(Agent)
```
