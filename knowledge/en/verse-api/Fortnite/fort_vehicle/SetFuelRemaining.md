# fort_vehicle.SetFuelRemaining

> Summary: Sets remaining amount of fuel. Clamped between 0.0 and max fuel capacity.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Vehicles`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Sets remaining amount of fuel. Clamped between 0.0 and max fuel capacity.
SetFuelRemaining<public>(Amount:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
