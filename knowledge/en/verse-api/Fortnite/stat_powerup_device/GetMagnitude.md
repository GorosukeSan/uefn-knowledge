# stat_powerup_device.GetMagnitude

> Summary: Returns the current *Magnitude* for the powerup. For the Stat Powerup, this is the value of the stat that the powerup will add or remove to a player that picks up the powerup.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Returns the current *Magnitude* for the powerup.
# For the Stat Powerup, this is the value of the stat that the powerup will add or remove to a player that picks up the powerup.
GetMagnitude<public>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
