# automated_turret_device.SetTargetRange

> Summary: Sets the range in meters at which the turret will target to `Range`. This is clamped between `2.0` and `100.0` meters. Setting it lower than 2m will disable Targeting.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the range in meters at which the turret will target to `Range`.
# This is clamped between `2.0` and `100.0` meters. Setting it lower than 2m will disable Targeting.
SetTargetRange<public>(Range:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetTargetRange(10) → (30)` → `no error`
