# class_and_team_selector_device.ChangeTeamAndClass

> Summary: Changes the `Agent`'s team and class.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Changes the `Agent`'s team and class.
ChangeTeamAndClass<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Team index → team index at each step of ChangeTeam(P) → ChangeSelectorTeam(P) → ChangeClass(P) → ChangeTeamAndClass(P) → back to the original team` → `team0=0 changeTeam=0 changeSelectorTeam=0 changeClass=0 changeTeamAndClass=0 restore=ok->0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Changes the team and class of `Agent`.
changeteamandclass_example := class(creative_device):
    @editable
    Target:class_and_team_selector_device = class_and_team_selector_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.ChangeTeamAndClass(Agent)
```
