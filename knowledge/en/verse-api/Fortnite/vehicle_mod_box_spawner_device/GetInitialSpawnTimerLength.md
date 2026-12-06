# vehicle_mod_box_spawner_device.GetInitialSpawnTimerLength

> Summary: Returns the total length of the initial spawn timer in seconds, regardless of the timer's current state.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the total length of the initial spawn timer in seconds, regardless of the timer's current state.
GetInitialSpawnTimerLength<public>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetInitialSpawnTimerLength as placed` → `0.000000`
