# game_action_instigator

> Summary: Whoever caused some damage or healing. It arrives in results such as [damage_result](../damage_result/README.md), and you turn it into an `agent` to use it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Game`

## How to use it
This adds damage to a score only when someone dealt it. Subscribe `OnDamaged` to `DamagedEvent()` on a character.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }

damage_score := class:
    var Scores:[agent]float = map{}

    OnDamaged(Result:damage_result):void =
        if:
            Attacker := Result.Instigator?.GetInstigatorAgent[]
            Total := (Scores[Attacker] or 0.0) + Result.Amount
            set Scores[Attacker] = Total
```

Damage with nobody behind it, such as falling, has `false` in `Instigator`. Unwrapping it with `?` leaves those out. Damage that players deal to themselves still counts; the example on [damage_result](../damage_result/README.md) shows how to leave it out.

## Behavior and notes
When your own code deals damage, put `Agent.GetInstigator()` in `Instigator` on [damage_args](../damage_args/README.md) so the damage counts as that agent's.

## Declaration
```verse
# Implemented by Fortnite objects that initiate game actions, such as damage and heal. For example, player or agents.
# Event listeners often use `game_action_instigators` to calculate player damage scores.
game_action_instigator<native><public> := interface<epic_internal>:
```

## Functions
| Function | Description |
| --- | --- |
| `GetInstigatorAgent` (extension) | Returns the `agent` behind the action. Fails if it is not an agent |
| `GetInstigator` (extension) | Gets it from an `agent` |

## Related
- [damage_result](../damage_result/README.md)
- [damage_args](../damage_args/README.md)
- [healing_result](../healing_result/README.md)
- [damageable](../damageable/README.md)
