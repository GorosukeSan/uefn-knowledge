# healable.HealedEvent

> Summary: Signaled when healing is applied to the `healable` object.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Signaled when healing is applied to the `healable` object.
HealedEvent<public>():listenable(healing_result)
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Set health to 50 and Heal(10) → HealedEvent` → `healedEvents=1`
- Verified (v44.00, in the editor; the difference of Get readings and the amounts passed by events): `Set health to 150/200 and shield to 40/150, then Damage(60) → Heal(70)` → 130 / 0 (DamagedShieldEvent 40, DamagedEvent 20) → 200 / 0 (HealedEvent 70)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 回復したときに知らせるイベント。
healedevent_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        for (Player : GetPlayspace().GetPlayers(), Character := Player.GetFortCharacter[]):
            Character.HealedEvent().Subscribe(OnHealed)

    OnHealed(Result:healing_result):void =
        Print("回復した")
```
