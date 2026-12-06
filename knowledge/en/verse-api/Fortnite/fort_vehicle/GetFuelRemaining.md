# fort_vehicle.GetFuelRemaining

> Summary: Returns the fuel state of the vehicle. If the vehicle uses fuel, this value will be between 0.0 and `GetFuelCapacity`. Otherwise, this value will be -1.0.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Vehicles`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Returns the fuel state of the vehicle. If the vehicle uses fuel, this value will be between 0.0 and `GetFuelCapacity`. Otherwise, this value will be -1.0.
GetFuelRemaining<public>()<transacts>:float
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
