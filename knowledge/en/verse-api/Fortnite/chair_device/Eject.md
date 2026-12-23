# chair_device.Eject

> Summary: Ejects any `agent` currently in the chair.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Ejects any `agent` currently in the chair.
Eject<public>():void = external {}

# Makes `Agent` exit this chair if they are currently in the chair.
Eject<public>(Agent:agent):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# チェアに座っている `agent` を排出する。`Agent` を指定するオーバーロードもある。
eject_example := class(creative_device):
    @editable
    Target:chair_device = chair_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Eject()
```
