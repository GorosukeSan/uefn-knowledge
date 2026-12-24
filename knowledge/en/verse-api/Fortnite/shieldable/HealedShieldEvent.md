# shieldable.HealedShieldEvent

> Summary: Signaled when the shield is healed.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Signaled when the shield is healed.
HealedShieldEvent<public>():listenable(healing_result)
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Set shield to 10 and Heal(30) → count of HealedShieldEvent / HealedEvent (health is full)` → `shieldHealed=0 healed=1`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Temporary/Diagnostics }

healedshieldevent_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        for (Player : GetPlayspace().GetPlayers()):
            if (Character := Player.GetFortCharacter[]):
                Check(Character)

    Check(Target:shieldable):void =
        Target.HealedShieldEvent().Subscribe(OnShieldHealed)

    OnShieldHealed(Result:healing_result):void =
        Print("The shield was restored")
```
