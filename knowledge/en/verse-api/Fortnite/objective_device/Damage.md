# objective_device.Damage

> Summary: objective_device.Damage
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
Damage<override>(Amount:float):void = external {}

Damage<override>(Args:damage_args):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Damage(10.0) → Damage(damage_args{Amount := 5.0})` → `start=100.000000 damage10=90.000000 damageArgs5=85.000000 damagedEvents=2 lastAmount=5.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Temporary/Diagnostics }

damage_example := class(creative_device):
    @editable
    Device:objective_device = objective_device{}

    OnBegin<override>()<suspends>:void =
        Device.Damage(25.0)
        Print("Health {Device.GetHealth()}")
```
