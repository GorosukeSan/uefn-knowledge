# fort_vehicle.RemoveAgent

> Summary: Removes the specified agent from the vehicle. Fails if the agent is not in the vehicle.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Vehicles`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Removes the specified agent from the vehicle. Fails if the agent is not in the vehicle.
RemoveAgent<public>(InAgent:agent)<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
