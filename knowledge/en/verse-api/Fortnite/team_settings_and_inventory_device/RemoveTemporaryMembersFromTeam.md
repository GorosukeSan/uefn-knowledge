# team_settings_and_inventory_device.RemoveTemporaryMembersFromTeam

> Summary: Returns all temporary team members for this Device's Team Setting Value back to their original Teams. If the device is configured to All, then this function will remove all Temporary Team members from any Temporary Team they are on, returning them to their original team.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Returns all temporary team members for this Device's Team Setting Value back to their original Teams.
# If the device is configured to All, then this function will remove all Temporary Team members from any Temporary Team they are on, returning them to their original team.
RemoveTemporaryMembersFromTeam<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
