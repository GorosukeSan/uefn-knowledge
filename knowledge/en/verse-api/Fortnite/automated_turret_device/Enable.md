# automated_turret_device.Enable

> Summary: Enables the turret to rotate, target, and track.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Enables the turret to rotate, target, and track.
Enable<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Disable → Enable → SetTarget(P) → GetTarget` → `targetAfterEnable=none`
