# ai_patrol_path_device.GoToNextPatrolGroup

> Summary: Commands patroller to follow the *Next Patrol Path Group* instead of the default *Patrol Path Group*.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Commands patroller to follow the *Next Patrol Path Group* instead of the default *Patrol Path Group*.
GoToNextPatrolGroup<public>(Patroller:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `Patroller` に、既定の巡回パスグループではなく「次の巡回パスグループ」に従うよう命じる。
gotonextpatrolgroup_example := class(creative_device):
    @editable
    Target:ai_patrol_path_device = ai_patrol_path_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.GoToNextPatrolGroup(Agent)
```
