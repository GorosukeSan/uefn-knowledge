# automated_turret_device.SetDamage

> Summary: Sets the amount of damage the turret will do per shot to targets to `Damage`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the amount of damage the turret will do per shot to targets to `Damage`.
SetDamage<public>(Damage:float):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetDamage(0.0)` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 1 発のダメージを設定する。
setdamage_example := class(creative_device):
    @editable
    Target:automated_turret_device = automated_turret_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetDamage(50.0)
```
