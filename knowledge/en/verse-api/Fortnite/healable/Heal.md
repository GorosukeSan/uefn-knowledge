# healable.Heal

> Summary: Heal the `healable` object anonymously by `Amount`. Setting `Amount` to less than 0 will cause no healing. Use `Heal(:healing_args):void` when healing is being applied from a known instigator and source.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Heal the `healable` object anonymously by `Amount`. Setting `Amount` to less than 0 will cause no healing.
# Use `Heal(:healing_args):void` when healing is being applied from a known instigator and source.
Heal<public>(Amount:float):void

# Cause `Args.Amount` damage to the `damageable` object. Setting `Amount` to less than 0 will cause no damage.
Heal<public>(Args:healing_args):void
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v43.12, in the editor): `Set health to 10 and Heal(25)` → `10+25=35.000000`
- Verified (v44.00, in the editor; the difference of Get readings and the amounts passed by events): `Set health to 150/200 and shield to 40/150, then Damage(60) → Heal(70)` → 130 / 0 (DamagedShieldEvent 40, DamagedEvent 20) → 200 / 0 (HealedEvent 70)

## Example
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 回復する（最大値まで）。
heal_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            Character.Heal(20.0)
```
