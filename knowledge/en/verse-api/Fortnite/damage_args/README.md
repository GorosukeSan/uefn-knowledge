# damage_args
> Summary: Passes who, with what and how much to `Damage` in one value.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Game`

## When to use it
For an amount alone, `Character.Damage(20.0)` is enough, but it leaves no record of who did it. Use this struct when a trap or custom weapon should score for its owner.

## How to use it
(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }

# A marker for damage from your own trap
spike_trap_source := class<castable>(game_action_causer){}

HitBySpike(Victim:fort_character, TrapOwner:agent):void =
    Args := damage_args:
        Instigator := option{TrapOwner.GetInstigator()}
        Source := option{spike_trap_source{}}
        Amount := 20.0
    Victim.Damage(Args)
```

`Instigator` does not take an `agent` directly; convert it with `GetInstigator()`. `Source` identifies where the damage came from. Make one empty class that inherits `game_action_causer`, and the receiver can cast `Source` of [damage_result](../damage_result/README.md) to see that it was your trap.

## Declaration
```verse
# Parameters for common damage functions on Fortnite objects.
damage_args<native><public> := struct:
    # Player, agent, etc. that instigated the damage to the object.
    Instigator<native><public>:?game_action_instigator = external {}

    # Player, weapon, vehicle, etc. that damaged the object.
    Source<native><public>:?game_action_causer = external {}

    # Amount of damage to apply to the object.
    Amount<native><public>:float
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Instigator` | `?game_action_instigator` | Who caused it. Made with `Agent.GetInstigator()`. |
| `Source` | `?game_action_causer` | What caused it (weapon, vehicle or your own class). |
| `Amount` | `float` | Amount of damage. |

## Related
- [damageable](../damageable/README.md)
- [Health (passing who and what)](../../../uefn/04_Gameplay_Platform/HealthPipeline.md)
