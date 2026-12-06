# tracker_device.GetActiveAgents

> Summary: Returns an array of agents that currently have this tracker active.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns an array of agents that currently have this tracker active.
GetActiveAgents<public>()<reads>:[]agent = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetActiveAgents before and after Assign(P)` → `before=0 after=1 firstIsPlayer=true`
