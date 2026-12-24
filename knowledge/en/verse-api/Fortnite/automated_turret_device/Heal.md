# automated_turret_device.Heal

> Summary: automated_turret_device.Heal
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
Heal<override>(Amount:float):void = external {}

Heal<override>(Args:healing_args):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Halve the health, then Heal(10.0) → Heal(healing_args{Amount := 5.0})` → `half=1000.000000 heal10=1010.000000 healArgs5=1015.000000 healedEvents=2 lastAmount=5.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Restores health (pass an amount or healing_args. HealedEvent fires).
heal_example := class(creative_device):
    @editable
    Target:automated_turret_device = automated_turret_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Heal(20.0)
```
