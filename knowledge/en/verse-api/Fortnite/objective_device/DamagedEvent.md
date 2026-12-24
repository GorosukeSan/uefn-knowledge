# objective_device.DamagedEvent

> Summary: objective_device.DamagedEvent
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
DamagedEvent<override>():listenable(damage_result) = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Subscribe to DamagedEvent() and Damage(3.0)` → `events=1 amount=3.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Temporary/Diagnostics }

damagedevent_example := class(creative_device):
    @editable
    Device:objective_device = objective_device{}

    OnBegin<override>()<suspends>:void =
        Device.DamagedEvent().Subscribe(OnDamaged)

    OnDamaged(Result:damage_result):void =
        Print("The objective took damage")
```
