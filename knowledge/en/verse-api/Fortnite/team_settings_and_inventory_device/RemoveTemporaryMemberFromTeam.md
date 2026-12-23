# team_settings_and_inventory_device.RemoveTemporaryMemberFromTeam

> Summary: Removes the `agent` from its Temporary Team. Decides based on whether the `agent` was on a Temporary Team. This will return them to the team they were on before they joined a Temporary Team
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Removes the `agent` from its Temporary Team.
# Decides based on whether the `agent` was on a Temporary Team.
# This will return them to the team they were on before they joined a Temporary Team
RemoveTemporaryMemberFromTeam<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

removetemporarymemberfromteam_example := class(creative_device):
    @editable
    Device:team_settings_and_inventory_device = team_settings_and_inventory_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Device.RemoveTemporaryMemberFromTeam(Agent)
```
