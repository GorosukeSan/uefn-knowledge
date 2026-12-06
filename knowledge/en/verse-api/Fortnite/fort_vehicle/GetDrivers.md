# fort_vehicle.GetDrivers

> Summary: Returns an array with all the current drivers of the vehicle, which is usually a single agent.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Vehicles`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Returns an array with all the current drivers of the vehicle, which is usually a single agent.
GetDrivers<public>()<reads>:[]agent
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
