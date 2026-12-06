# service_station_device.GetMaxHealth

> Summary: Returns the maximum health of the object. This value will be between 1.0 and Inf.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Returns the maximum health of the object. This value will be between 1.0 and Inf.
GetMaxHealth<override>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
