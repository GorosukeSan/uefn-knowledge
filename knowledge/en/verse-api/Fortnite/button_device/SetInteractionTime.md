# button_device.SetInteractionTime

> Summary: Sets the duration of the interaction required to activate this device (in seconds).
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the duration of the interaction required to activate this device (in seconds).
SetInteractionTime<public>(Time:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v43.12, in the editor): `SetInteractionTime(1.5) / SetInteractionText / SetMaxTriggerCount(3) → Get` → `time=1.500000 max=3 remaining=3`
