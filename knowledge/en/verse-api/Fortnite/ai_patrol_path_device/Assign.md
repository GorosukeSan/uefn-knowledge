# ai_patrol_path_device.Assign

> Summary: Assign an AI to this patrol path.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Assign an AI to this patrol path.
Assign<public>(Patroller:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `Patroller` のAIをこの巡回パスに割り当てる。
assign_example := class(creative_device):
    @editable
    Target:ai_patrol_path_device = ai_patrol_path_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Assign(Agent)
```
