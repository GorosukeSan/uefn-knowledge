# vfx_creator_device.RemoveFromAll

> Summary: Removes the effect for every `agent` and continues playing at the device location. This option is only valid if *Stick to Player* is enabled.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Removes the effect for every `agent` and continues playing at the device location. This option is only valid if *Stick to Player* is enabled.
RemoveFromAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `BeginForAll → RemoveFromAll` → `no error`

## Notes
- Only effective when *Stick to Player* is enabled.
