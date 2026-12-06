# tracker_device.AssignToAll

> Summary: Assigns this device to all valid `agent`s.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Assigns this device to all valid `agent`s.
AssignToAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AssignToAll → number of GetActiveAgents and the number of players` → `activeAgents=1 players=1`
