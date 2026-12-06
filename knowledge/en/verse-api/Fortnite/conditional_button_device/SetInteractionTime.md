# conditional_button_device.SetInteractionTime

> Summary: Sets the time (in seconds) that an interaction with this device should take to complete.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the time (in seconds) that an interaction with this device should take to complete.
SetInteractionTime<public>(Time:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetInteractionTime(1.5) → GetInteractionTime, then restore` → `before=0.000000 after=1.500000`
