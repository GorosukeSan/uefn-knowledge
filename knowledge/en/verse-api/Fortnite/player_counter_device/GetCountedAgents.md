# player_counter_device.GetCountedAgents

> Summary: Returns an array of agents that are currently counted by the device.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns an array of agents that are currently counted by the device.
GetCountedAgents<public>()<reads>:[]agent = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Register(P) → GetCountedAgents` → `length=1 firstIsPlayer=true`
