# player_movement_settings_device.GetPriority

> Summary: Returns the priority of the device, the active device in the highest priority will be applied to the provided agents.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Returns the priority of the device, the active device in the highest priority will be applied to the provided agents.
GetPriority<public>()<reads>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
