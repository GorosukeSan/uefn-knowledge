# damage_result
> Summary: One hit, as delivered by `DamagedEvent`: the target, the amount, who caused it and whether it hit a weak point.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Game`

## How to use it
This adds points only when the attacker is known.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }

damage_score := class:
    var Points:[agent]float = map{}

    # Cancel the result when you no longer need it
    Watch(Character:fort_character):cancelable =
        Character.DamagedEvent().Subscribe(OnDamaged)

    OnDamaged(Result:damage_result):void =
        if:
            Attacker := Result.Instigator?.GetInstigatorAgent[]
            Victim := fort_character[Result.Target].GetAgent[]
            Attacker <> Victim
            Current := Points[Attacker] or 0.0
            set Points[Attacker] = Current + Result.Amount
```

`Instigator` is `false` for falls, the environment, and damage where code passed only an amount. Turn it back into an `agent` with `GetInstigatorAgent[]`. `Attacker <> Victim` leaves out damage players do to themselves.

## Declaration
```verse
# Results for damage events on Fortnite objects.
damage_result<native><public> := struct<epic_internal>:
    # Object that was damaged.
    Target<native><public>:damageable

    # Amount of damage applied to `Target`.
    Amount<native><public>:float

    # Player, agent, etc. that instigated the damage to `Target`. Can be false when damage is instigated by code, the environment, etc.
    Instigator<native><public>:?game_action_instigator = external {}

    # Player, weapon, vehicle, etc. that damaged `Target`. Can be false when damage is caused by code, the environment, etc.
    Source<native><public>:?game_action_causer = external {}

    # `true` if the damage hit a weakpoint, `false` otherwise.
    IsWeakpointDamage<native><public>:logic = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Target` | `damageable` | What was damaged. |
| `Amount` | `float` | Amount of damage. |
| `Instigator` | `?game_action_instigator` | Who caused it, or `false` if unknown. |
| `Source` | `?game_action_causer` | What caused it: a weapon, or your own class passed with [damage_args](../damage_args/README.md). |
| `IsWeakpointDamage` | `logic` | `true` if it hit a weak point. |

## Related
- [damageable](../damageable/README.md)
