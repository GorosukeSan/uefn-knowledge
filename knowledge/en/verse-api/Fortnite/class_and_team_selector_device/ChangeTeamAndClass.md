# class_and_team_selector_device.ChangeTeamAndClass

> Summary: Changes the `Agent`'s team and class.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Changes the `Agent`'s team and class.
ChangeTeamAndClass<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Team index → team index at each step of ChangeTeam(P) → ChangeSelectorTeam(P) → ChangeClass(P) → ChangeTeamAndClass(P) → back to the original team` → `team0=0 changeTeam=0 changeSelectorTeam=0 changeClass=0 changeTeamAndClass=0 restore=ok->0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `Agent` のチームとクラスを変更する。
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
