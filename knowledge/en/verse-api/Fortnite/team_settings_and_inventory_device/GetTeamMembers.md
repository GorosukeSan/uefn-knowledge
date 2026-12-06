# team_settings_and_inventory_device.GetTeamMembers

> Summary: Returns an array of agents that are currently of the team defined by this device.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Returns an array of agents that are currently of the team defined by this device.
GetTeamMembers<public>()<reads>:[]agent = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
