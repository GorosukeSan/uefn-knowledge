# tracker_device.Remove

> Summary: Removes this device from `Agent` (and any `agent`s sharing progress).
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Removes this device from `Agent` (and any `agent`s sharing progress).
Remove<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Assign(P) → Remove(P) → IsActive[P]` → `activeAfterRemove=false activeAgents=0`
