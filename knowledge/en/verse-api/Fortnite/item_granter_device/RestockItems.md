# item_granter_device.RestockItems

> Summary: Restocks this device back to its starting inventory count.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Restocks this device back to its starting inventory count.
RestockItems<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RestockItems → GetItemGrantCountAtIndex` → `counts[0..3]=3,3,3,3`
