# vehicle_mod_box_spawner_device.GetActiveTimerRemaining

> Summary: Returns the remaining time (in seconds) of the device's active spawn timer. * If there is no active timer, return `0.0`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the remaining time (in seconds) of the device's active spawn timer.
# * If there is no active timer, return `0.0`.
GetActiveTimerRemaining<public>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetActiveTimerRemaining while a box is out` → `spawned=true remaining=0.000000`
