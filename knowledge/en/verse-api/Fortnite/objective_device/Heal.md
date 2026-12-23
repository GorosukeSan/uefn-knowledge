# objective_device.Heal

> Summary: objective_device.Heal
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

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
- Partially verified (v44.00, in the editor): `Halve the health, then Heal(10.0) → Heal(healing_args{Amount := 5.0})` → `half=50.000000 heal10=60.000000 healArgs5=65.000000 healedEvents=2 lastAmount=5.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }

heal_example := class(creative_device):
    @editable
    Device:objective_device = objective_device{}

    OnBegin<override>()<suspends>:void =
        Device.Heal(20.0)
```
