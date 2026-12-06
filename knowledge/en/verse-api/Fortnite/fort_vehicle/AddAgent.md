# fort_vehicle.AddAgent

> Summary: Attempts to add the agent to the `fort_vehicle`. If there are no empty seats, or the agent cannot otherwise be placed in the vehicle, the operation fails.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Vehicles`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Attempts to add the agent to the `fort_vehicle`. If there are no empty seats, or the agent cannot otherwise be placed in the vehicle, the operation fails.
AddAgent<public>(InAgent:agent)<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
