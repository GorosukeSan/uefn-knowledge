# capture_area_device.GiveControl

> Summary: Gives control of this device to the capturing `agent`'s team.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Gives control of this device to the capturing `agent`'s team.
GiveControl<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Reset → subscribe to ControlChangeEvent and GiveControl(P)` → `controlChangeEvents=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Makes the agent's team capture the area (ControlChangeEvent).
givecontrol_example := class(creative_device):
    @editable
    Target:capture_area_device = capture_area_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.GiveControl(Agent)
```
