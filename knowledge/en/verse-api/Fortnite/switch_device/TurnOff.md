# switch_device.TurnOff

> Summary: Turns off the device with `Agent` acting as the instigator of the action.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Turns off the device with `Agent` acting as the instigator of the action.
TurnOff<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetState(true) → subscribe to TurnedOffEvent and TurnOff(P)` → `turnedOffEvents=1 state=off`
