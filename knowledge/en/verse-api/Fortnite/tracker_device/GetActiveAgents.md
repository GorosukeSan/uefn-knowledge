# tracker_device.GetActiveAgents

> Summary: Returns an array of agents that currently have this tracker active.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns an array of agents that currently have this tracker active.
GetActiveAgents<public>()<reads>:[]agent = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetActiveAgents before and after Assign(P)` → `before=0 after=1 firstIsPlayer=true`
<!-- CHK:BEGIN -->
- Verified (v44.00, in the editor; IsActive, GetActiveAgents and GetValue): `AssignToAll → Increment → RemoveFromAll → Increment → Assign → Complete. Running totals of GetValue(P), IsActive, GetActiveAgents and events` → `| start: val=0 active=1 n=1 comp=0 | assignAll: val=0 active=1 n=1 comp=0 | inc: val=1 active=1 n=1 comp=0 | removeAll: val=1 active=0 n=0 comp=0 | incRemoved: val=1 active=0 n=0 comp=0 | assign: val=1 active=1 n=1 comp=0 | remove: val=1 active=0 n=0 comp=0 `

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getactiveagents_example := class(creative_device):
    @editable
    Device:tracker_device = tracker_device{}

    OnBegin<override>()<suspends>:void =
        Agents := Device.GetActiveAgents()
        Print("割り当て中: {Agents.Length} 人")
```
