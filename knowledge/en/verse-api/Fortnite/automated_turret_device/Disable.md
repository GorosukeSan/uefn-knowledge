# automated_turret_device.Disable

> Summary: Disables the turret, causing it to close and ignore its activation radius.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disables the turret, causing it to close and ignore its activation radius.
Disable<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Disable → SetTarget(P) → GetTarget` → `targetWhileDisabled=none`
