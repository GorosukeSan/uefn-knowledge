# switch_device.GetInteractionTime

> Summary: Returns the *Interaction Time* required to activate this device (in seconds).
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the *Interaction Time* required to activate this device (in seconds).
GetInteractionTime<public>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetInteractionTime as placed` → `0.000000`
