# objective_device.SetHealth

> Summary: objective_device.SetHealth
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
SetHealth<override>(Health:float)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetHealth(half of max) / (max + 100) → GetHealth` → `max=100.000000 setHalf=50.000000 setOverMax=100.000000`
