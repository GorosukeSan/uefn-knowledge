# vfx_creator_device.Remove

> Summary: Removes the effect from `Agent` and continues playing at the device location. This option is only valid if *Stick to Player* is enabled.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Removes the effect from `Agent` and continues playing at the device location. This option is only valid if *Stick to Player* is enabled.
Remove<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Begin(P) → Remove(P)` → `no error`

## Notes
- Only effective when *Stick to Player* is enabled.
