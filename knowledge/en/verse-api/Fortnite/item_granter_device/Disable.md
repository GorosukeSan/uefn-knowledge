# item_granter_device.Disable

> Summary: Disables this device.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disables this device.
Disable<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Disable → GrantItem(P) → number of ItemGrantedEvent` → `grantWhileDisabled: granted=0 withCount=0 lastCount=-99`
