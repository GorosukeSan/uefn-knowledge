# team_settings_and_inventory_device.RemoveTemporaryMembersFromTeam

> Summary: Returns all temporary team members for this Device's Team Setting Value back to their original Teams. If the device is configured to All, then this function will remove all Temporary Team members from any Temporary Team they are on, returning them to their original team.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns all temporary team members for this Device's Team Setting Value back to their original Teams.
# If the device is configured to All, then this function will remove all Temporary Team members from any Temporary Team they are on, returning them to their original team.
RemoveTemporaryMembersFromTeam<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

removetemporarymembersfromteam_example := class(creative_device):
    @editable
    Device:team_settings_and_inventory_device = team_settings_and_inventory_device{}

    OnBegin<override>()<suspends>:void =
        Device.RemoveTemporaryMembersFromTeam()
```
