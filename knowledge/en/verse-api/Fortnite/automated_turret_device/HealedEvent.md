# automated_turret_device.HealedEvent

> Summary: automated_turret_device.HealedEvent
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
HealedEvent<override>():listenable(healing_result) = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Heal(10) at full health, and the HealedEvent of Heal(10) at half health` → `healAtFull events=1 | healAtHalf events=2 amount=10.000000`
- v44.00: `At full health, Heal with healing_args and with 0.0, and check the count and amount of HealedEvent` → `atFull args5: events=1 amount=0.000000 | then Heal(0.0): events=1 amount=0.000000 health=1727.000000`
- v44.00: `Heal twice the max on half health (over-heal) and look at the event amount and final health` → `overheal from half by 4000.000000: events=1 amount=1000.000000 finalHealth=1937.000000 max=2000.000000`
<!-- CHK:BEGIN -->

## Notes
- Heal(10) at full health still fired HealedEvent once. Heal(0.0) fired it too.
- When Heal was called with twice the maximum on half health, the event amount was the missing part (1000) and health stopped at the maximum.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Event that signals when the turret is healed.
healedevent_example := class(creative_device):
    @editable
    Turret:automated_turret_device = automated_turret_device{}

    OnBegin<override>()<suspends>:void =
        Turret.HealedEvent().Subscribe(OnHealed)

    OnHealed(Result:healing_result):void =
        Print("The turret was healed")
```
