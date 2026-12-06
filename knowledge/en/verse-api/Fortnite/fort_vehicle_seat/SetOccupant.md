# fort_vehicle_seat.SetOccupant

> Summary: Attempts to seat `Agent` into this seat. Fails if the seat is occupied or the agent cannot be seated. Setting the occupant to `false` will remove any seated agent.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Vehicles`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Attempts to seat `Agent` into this seat. Fails if the seat is occupied or the agent cannot be seated. Setting the occupant to `false` will remove any seated agent.
SetOccupant<native><public>(Value:?agent)<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
