# timer_device.GetActiveDuration

> Summary: Returns the remaining time (in seconds) on the timer for `Agent`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the remaining time (in seconds) on the timer for `Agent`.
GetActiveDuration<public>(Agent:agent)<transacts>:float = external {}

# Returns the remaining time (in seconds) on the timer if it is set to be global.
GetActiveDuration<public>()<transacts>:float = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Start with 10 seconds → GetActiveDuration() and GetActiveDuration(P) after 0.5 seconds` → `global=9.499094 agent=9.499094`
