# button_device.GetInteractionTime

> Summary: Returns the duration of the interaction required to activate this device (in seconds).
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Returns the duration of the interaction required to activate this device (in seconds).
GetInteractionTime<public>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
