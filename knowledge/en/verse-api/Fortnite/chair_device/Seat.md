# chair_device.Seat

> Summary: Makes `Agent` sit on this chair if they meet the requirements.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Makes `Agent` sit on this chair if they meet the requirements.
Seat<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 要件を満たす場合に `Agent` をこのチェアに座らせる。
seat_example := class(creative_device):
    @editable
    Target:chair_device = chair_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Seat(Agent)
```
