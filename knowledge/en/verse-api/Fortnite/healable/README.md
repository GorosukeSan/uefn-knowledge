# healable

> Summary: The shared interface of things that can be healed. `Heal` restores the health of a `fort_character`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Game`

## When to use it
Use it for healing zones, a full refill at a checkpoint, or a reward for an elimination. If you want to restore up to a certain level, `SetHealth` of [healthful](../healthful/README.md) fits better than adding with `Heal`.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Refills the health and shield of anyone who reaches the checkpoint
checkpoint_heal_device := class(creative_device):
    @editable
    Checkpoint:volume_device = volume_device{}

    OnBegin<override>()<suspends>:void =
        Checkpoint.AgentEntersEvent.Subscribe(Refill)

    Refill(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            Character.Heal(Character.GetMaxHealth())
            Character.SetShield(Character.GetMaxShield())
```

## Behavior and notes
`Heal` restores health only; the excess does not go to the shield (v44.00). To restore the shield too, add `SetShield` of [shieldable](../shieldable/README.md), as in the example.

`HealedEvent` arrived even when health was already full and did not go up (v44.00). To react only to a real increase, compare `GetHealth()` before and after.

## Declaration
```verse
# Implemented by Fortnite objects that can be healed.
healable<native><public> := interface<epic_internal>:
    # Heal the `healable` object anonymously by `Amount`. Setting `Amount` to less than 0 will cause no healing.
    # Use `Heal(:healing_args):void` when healing is being applied from a known instigator and source.
    Heal<public>(Amount:float):void

    # Cause `Args.Amount` damage to the `damageable` object. Setting `Amount` to less than 0 will cause no damage.
    Heal<public>(Args:healing_args):void

    # Signaled when healing is applied to the `healable` object.
    HealedEvent<public>():listenable(healing_result)
```

## Functions
| Function | Description |
| --- | --- |
| `Heal` | Heals. A plain `float` is anonymous; [healing_args](../healing_args/README.md) records who did it. |
| `HealedEvent` | Fires with a [healing_result](../healing_result/README.md) when healed. |
