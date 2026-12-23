# tracker_device.RemoveFromAll

> Summary: Removes this device from all valid `agent`s.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Removes this device from all valid `agent`s.
RemoveFromAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AssignToAll → RemoveFromAll → number of GetActiveAgents` → `active=1->0`
<!-- CHK:BEGIN -->
- Verified (v44.00, in the editor; IsActive, GetActiveAgents and GetValue): `AssignToAll → Increment → RemoveFromAll → Increment → Assign → Complete. Running totals of GetValue(P), IsActive, GetActiveAgents and events` → `| start: val=0 active=1 n=1 comp=0 | assignAll: val=0 active=1 n=1 comp=0 | inc: val=1 active=1 n=1 comp=0 | removeAll: val=1 active=0 n=0 comp=0 | incRemoved: val=1 active=0 n=0 comp=0 | assign: val=1 active=1 n=1 comp=0 | remove: val=1 active=0 n=0 comp=0 `

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

removefromall_example := class(creative_device):
    @editable
    Device:tracker_device = tracker_device{}

    OnBegin<override>()<suspends>:void =
        Device.RemoveFromAll()
```
