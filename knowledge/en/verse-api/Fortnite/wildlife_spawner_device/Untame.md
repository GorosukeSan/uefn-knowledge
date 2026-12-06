# wildlife_spawner_device.Untame

> Summary: Untames any tamed wildlife that belong to `Agent`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Untames any tamed wildlife that belong to `Agent`.
Untame<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Spawn → Tame(P) → subscribe to UntamedEvent and Untame(P)` → `untamedEvents=1`
