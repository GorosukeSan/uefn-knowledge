# team_settings_and_inventory_device.IsOnTeam

> Summary: Is true if `Agent` is on *Team*.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Is true if `Agent` is on *Team*.
IsOnTeam<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Verified (v44.00, in the editor; GetTeamMembers, IsOnTeam and GetTeam of fort_team_collection agree): `Count of GetTeamMembers and IsOnTeam(P), compared with GetTeam of fort_team_collection` → `members=1 isOnTeam=1 playerTeamIndex0=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isonteam_example := class(creative_device):
    @editable
    Device:team_settings_and_inventory_device = team_settings_and_inventory_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Device.IsOnTeam[Agent]):
            Print("このチームに所属")
        else:
            Print("所属していない")
```
