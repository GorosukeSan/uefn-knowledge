# powerup_device.GetRemainingTime

> Summary: If the `Agent` has the effect applied to them, this will return the remaining time the effect has. Returns -1.0 if the effect has an infinite duration. Returns 0.0 if the `Agent` does not have the effect applied.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# If the `Agent` has the effect applied to them, this will return the remaining time the effect has.
# Returns -1.0 if the effect has an infinite duration.
# Returns 0.0 if the `Agent` does not have the effect applied.
GetRemainingTime<public>(Agent:agent)<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
