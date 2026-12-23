# shieldable.SetShield

> Summary: Sets the shield state of the object. * Shield state will be clamped between 0.0 and `MaxShield`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Sets the shield state of the object.
# * Shield state will be clamped between 0.0 and `MaxShield`.
SetShield<public>(Shield:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v43.12, in the editor): `SetShield(30) → restore` → `max=100.000000 set30=30.000000 before=0.000000`
- Verified (v44.00, in the editor; the difference of Get readings and the amounts passed by events): `Set health to 150/200 and shield to 40/150, then Damage(60) → Heal(70)` → 130 / 0 (DamagedShieldEvent 40, DamagedEvent 20) → 200 / 0 (HealedEvent 70)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }

setshield_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        for (Player : GetPlayspace().GetPlayers()):
            if (Character := Player.GetFortCharacter[]):
                Check(Character)

    Check(Target:shieldable):void =
        Target.SetShield(50.0)
```
