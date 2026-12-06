# trigger_base_device.SetResetDelay

> Summary: Sets the time (in seconds) after triggering, before the device can be triggered again (if `MaxTrigger` count allows).
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the time (in seconds) after triggering, before the device can be triggered again (if `MaxTrigger` count allows).
SetResetDelay<public>(Time:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v43.12, in the editor): `SetResetDelay(1.5) / SetTransmitDelay(0.25) → Get` → `reset=1.500000 transmit=0.250000`
