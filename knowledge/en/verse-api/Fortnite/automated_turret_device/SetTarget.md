# automated_turret_device.SetTarget

> Summary: Set the supplied `Agent` as the turret's target. * The target will only change if `Agent` is within the activation radius, has direct line-of-sight to the turret, is on a targetable team as determined by `Possible Targets`, and is not Down But Not Out.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Set the supplied `Agent` as the turret's target.
# * The target will only change if `Agent` is within the activation radius, has direct line-of-sight to the turret,
# is on a targetable team as determined by `Possible Targets`, and is not Down But Not Out.
SetTarget<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to TargetFoundEvent, SetTarget(P) → GetTarget` → `target=none targetFoundEvents=0`

## Notes
- Right after SetTarget(P), GetTarget was still none, and TargetFoundEvent did not fire.
