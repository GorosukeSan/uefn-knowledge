# fort_vehicle.GetPassengers

> Summary: fort_vehicle.GetPassengers
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Vehicles`

## Declaration
```verse
@deprecated {Message := "Use `GetOccupants` instead. To convert to `fort_character`, use `for (Agent : Vehicle.GetOccupants(), Character := Agent.GetFortCharacter[])\{ Character \}`."}
GetPassengers<public>()<transacts>:[]fort_character = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@deprecated {Message := "Use `GetOccupants` instead. To convert to `fort_character`, use `for (Agent : Vehicle.GetOccupants(), Character := Agent.GetFortCharacter[])\{ Character \}`."}`: deprecated

## Notes
- Deprecated: use `GetOccupants`. If you need `fort_character`, convert it with `Agent.GetFortCharacter[]`.
