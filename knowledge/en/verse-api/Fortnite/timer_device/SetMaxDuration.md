# timer_device.SetMaxDuration

> Summary: Sets the maximum duration of the timer (in seconds).
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the maximum duration of the timer (in seconds).
SetMaxDuration<public>(Time:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetMaxDuration(20) → GetMaxDuration, then restore` → `before=60.000000 after=20.000000`
