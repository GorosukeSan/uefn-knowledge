# shieldable.DamagedShieldEvent

> Summary: Signaled when the shield is damaged.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Signaled when the shield is damaged.
DamagedShieldEvent<public>():listenable(damage_result)
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Set shield to 50 and Damage(20) → number of DamagedShieldEvent / DamagedEvent` → `shieldDamaged=1 damaged=0 healthAfter=100.000000`
- Verified (v44.00, in the editor; the difference of Get readings and the amounts passed by events): `Set health to 150/200 and shield to 40/150, then Damage(60) → Heal(70)` → 130 / 0 (DamagedShieldEvent 40, DamagedEvent 20) → 200 / 0 (HealedEvent 70)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Temporary/Diagnostics }

damagedshieldevent_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        for (Player : GetPlayspace().GetPlayers()):
            if (Character := Player.GetFortCharacter[]):
                Check(Character)

    Check(Target:shieldable):void =
        Target.DamagedShieldEvent().Subscribe(OnShieldDamaged)

    OnShieldDamaged(Result:damage_result):void =
        Print("シールドがダメージを受けた")
```
