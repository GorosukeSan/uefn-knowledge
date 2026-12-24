# healable.HealedEvent

> Summary: Signaled when healing is applied to the `healable` object.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Signaled when healing is applied to the `healable` object.
HealedEvent<public>():listenable(healing_result)
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Set health to 50 and Heal(10) → HealedEvent` → `healedEvents=1`
- v44.00: `Set health to 150/200 and shield to 40/150, then Damage(60) → Heal(70)` → 130 / 0 (DamagedShieldEvent 40, DamagedEvent 20) → 200 / 0 (HealedEvent 70)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Event that signals when healed.
healedevent_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        for (Player : GetPlayspace().GetPlayers(), Character := Player.GetFortCharacter[]):
            Character.HealedEvent().Subscribe(OnHealed)

    OnHealed(Result:healing_result):void =
        Print("Healed")
```
