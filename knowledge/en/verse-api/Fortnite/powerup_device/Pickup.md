# powerup_device.Pickup

> Summary: Grants this powerup to `Agent`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Grants this powerup to `Agent`.
Pickup<public>(Agent:agent):void = external {}

# Grants this powerup without an agent reference.
# Requires *Apply To* set to *All Players*.
Pickup<public>():void = external {}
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

pickup_example := class(creative_device):
    @editable
    Device:health_powerup_device = health_powerup_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人に付与する。
        Device.Pickup(Agent)
```
