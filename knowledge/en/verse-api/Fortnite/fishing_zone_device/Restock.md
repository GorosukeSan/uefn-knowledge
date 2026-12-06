# fishing_zone_device.Restock

> Summary: Returns all caught and removed items to the inventory. This only works when *Pool Type* is set to *Device Inventory*.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns all caught and removed items to the inventory. This only works when *Pool Type* is set to *Device Inventory*.
Restock<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Notes
- Works only when *Pool Type* is *Device Inventory*
