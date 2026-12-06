# tracker_device.Assign

> Summary: Assigns the device to `Agent` (and any `agent`s sharing progress).
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Assigns the device to `Agent` (and any `agent`s sharing progress).
Assign<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsActive[P] and the number of GetActiveAgents before and after Assign(P)` → `activeBefore=true afterAssign=true activeAgents=1`

## Notes
- IsActive[P] was already true before Assign.
