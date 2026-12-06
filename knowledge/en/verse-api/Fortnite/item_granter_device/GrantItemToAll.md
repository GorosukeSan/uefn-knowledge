# item_granter_device.GrantItemToAll

> Summary: Grants an item without requiring an agent reference. This only works when *Receiving Players* is set to *All* or *Team Index*.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Grants an item without requiring an agent reference.
# This only works when *Receiving Players* is set to *All* or *Team Index*.
GrantItemToAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to the event and GrantItemToAll` → `granted=0 withCount=0 lastCount=-99 index=0`

## Notes
- Works only when *Receiving Players* is *All* or *Team Index*.
