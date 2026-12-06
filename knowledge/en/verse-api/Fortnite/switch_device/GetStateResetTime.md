# switch_device.GetStateResetTime

> Summary: Returns the value of *State Reset Time*, in seconds, for the device. Returns -1.0 if *State Reset Time* is not used.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the value of *State Reset Time*, in seconds, for the device. Returns -1.0 if *State Reset Time* is not used.
GetStateResetTime<public>()<transacts>:float = external {}

# Returns the value of *State Reset Time*, in seconds, for the device, for a specific player. Returns -1.0 if *State Reset Time* is not used.
GetStateResetTime<public>(Agent:agent)<transacts>:float = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetStateResetTime() / (P) as placed` → `global=-1.000000 agent=-1.000000`

## Notes
- The value left as placed was -1.0.
