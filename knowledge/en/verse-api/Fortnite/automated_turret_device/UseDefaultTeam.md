# automated_turret_device.UseDefaultTeam

> Summary: Set the turret to the Default Team. * Only usable if `Possible Targets` is not set to `Everyone`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Set the turret to the Default Team.
# * Only usable if `Possible Targets` is not set to `Everyone`.
UseDefaultTeam<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `UseDefaultTeam → back to SetTeam(P)` → `no error`
