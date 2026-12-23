# team_settings_and_inventory_device.GetTeamMembers

> Summary: Returns an array of agents that are currently of the team defined by this device.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns an array of agents that are currently of the team defined by this device.
GetTeamMembers<public>()<reads>:[]agent = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Verified (v44.00, in the editor; agrees with IsOnTeam and GetTeam of fort_team_collection): `Count of GetTeamMembers and IsOnTeam(P), compared with GetTeam of fort_team_collection` → `members=1 isOnTeam=1 playerTeamIndex0=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getteammembers_example := class(creative_device):
    @editable
    Device:team_settings_and_inventory_device = team_settings_and_inventory_device{}

    OnBegin<override>()<suspends>:void =
        Members := Device.GetTeamMembers()
        Print("チームの人数: {Members.Length}")
```
