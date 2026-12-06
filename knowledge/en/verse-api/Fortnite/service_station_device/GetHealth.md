# service_station_device.GetHealth

> Summary: Returns the health state of the object. This value will between 0.0 and `GetMaxHealth`
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Returns the health state of the object. This value will between 0.0 and `GetMaxHealth`
GetHealth<override>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
