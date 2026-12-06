# switch_device.SetInteractionTime

> Summary: Sets the *Interaction Time* required to activate this device (in seconds).
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the *Interaction Time* required to activate this device (in seconds).
SetInteractionTime<public>(Time:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetInteractionTime(1.5) → GetInteractionTime, then restore` → `before=0.000000 after=1.500000`
