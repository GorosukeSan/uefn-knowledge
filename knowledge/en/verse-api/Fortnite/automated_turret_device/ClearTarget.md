# automated_turret_device.ClearTarget

> Summary: Clears the turret's current target and returns the turret to searching for targets. * If the current target is still in range, it'll likely be the best target, and will be reacquired. * Combine with disabled targeting for best results.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Clears the turret's current target and returns the turret to searching for targets.
# * If the current target is still in range, it'll likely be the best target, and will be reacquired.
# * Combine with disabled targeting for best results.
ClearTarget<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetTarget(P) → subscribe to TargetLostEvent and ClearTarget` → `before=none after=none targetLostEvents=0`
