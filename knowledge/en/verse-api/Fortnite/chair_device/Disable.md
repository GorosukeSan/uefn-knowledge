# chair_device.Disable

> Summary: Disables the Chair. A disabled Chair cannot be interacted with and any `agent` currently occupying the Chair will be ejected.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disables the Chair.
# A disabled Chair cannot be interacted with
# and any `agent` currently occupying the Chair will be ejected.
Disable<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# チェアを無効にする。無効なチェアは操作できず、座っている `agent` は排出される。
disable_example := class(creative_device):
    @editable
    Target:chair_device = chair_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Disable()
```
