# tracker_device.RemoveFromAll

> Summary: Removes this device from all valid `agent`s.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Removes this device from all valid `agent`s.
RemoveFromAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AssignToAll → RemoveFromAll → number of GetActiveAgents` → `active=1->0`
