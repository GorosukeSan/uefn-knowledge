# automated_turret_device.Enable

> Summary: Enables the turret to rotate, target, and track.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Enables the turret to rotate, target, and track.
Enable<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Disable → Enable → SetTarget(P) → GetTarget` → `targetAfterEnable=none`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Activates the turret (rotating, searching and tracking).
enable_example := class(creative_device):
    @editable
    Target:automated_turret_device = automated_turret_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Enable()
```
