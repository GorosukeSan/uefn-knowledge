# wildlife_spawner_device.UntameAll

> Summary: Untames all wildlife.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Untames all wildlife.
UntameAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Spawn → Tame(P) → subscribe to UntamedEvent and UntameAll` → `untamedEvents=1`
