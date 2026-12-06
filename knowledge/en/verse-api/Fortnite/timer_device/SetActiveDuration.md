# timer_device.SetActiveDuration

> Summary: Sets the remaining time (in seconds) on the timer, if active, on `Agent`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the remaining time (in seconds) on the timer, if active, on `Agent`.
SetActiveDuration<public>(Time:float, Agent:agent):void = external {}

# Sets the remaining time (in seconds) on the timer, if active. Use this function if the timer is set to use the same time for all `agent`'s.
SetActiveDuration<public>(Time:float):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v43.12, in the editor): `SetMaxDuration(30) / SetActiveDuration(10) → Get` → `max=30.000000 active=10.000000 perAgent=false`
