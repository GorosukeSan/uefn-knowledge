# damageable

> Summary: The shared interface of things that can take damage, such as `fort_character` and `objective_device`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Game`

## When to use it
Use it to reduce health from traps, custom weapons or a time-out penalty. `Character.Damage(20.0)` is all it takes. To credit whoever scored the elimination, pass who did it through [damage_args](../damage_args/README.md), not just the amount.

## How to use it
A floor that deals damage every second while someone stands on it.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

lava_floor_device := class(creative_device):

    @editable
    Lava:volume_device = volume_device{}

    @editable
    DamagePerSecond:float = 10.0

    OnBegin<override>()<suspends>:void =
        loop:
            Sleep(1.0)
            for:
                Agent : Lava.GetAgentsInVolume()
                Character := Agent.GetFortCharacter[]
            do:
                Character.Damage(DamagePerSecond)
```

## Behavior and notes
Shield goes down first. With 150 health and 40 shield, `Damage(60.0)` left 130 health and 0 shield (v44.00).

The amount in `DamagedEvent` is only the part taken from health. It does not arrive when the shield absorbs everything, so to detect every hit, also wait for `DamagedShieldEvent` of [shieldable](../shieldable/README.md).

For about 5 seconds after a player spawned or respawned, `Damage` sometimes took no health. `DamagedEvent` still arrived with an amount of 0, so check that the amount is greater than 0 (v44.10). A negative amount does not heal; it does nothing.

Your own classes cannot implement this interface (`<epic_internal>`). To build something breakable, attach a [health_component](../../UnrealEngine/health_component/README.md) to an entity.

## Declaration
```verse
# Implemented by Fortnite objects that can be damaged.
damageable<native><public> := interface<epic_internal>:
    # Damage the `damageable` object anonymously by `Amount`. Setting `Amount` to less than 0 will cause no damage.
    # Use `Damage(:damage_args):void` when damage is being applied from a known instigator and source.
    Damage<public>(Amount:float):void

    # Damage the `damageable` object by `Args.Amount`. Setting `Amount` to less than 0 will cause no damage.
    Damage<public>(Args:damage_args):void

    # Signaled when damage is applied to the `damageable` object.
    DamagedEvent<public>():listenable(damage_result)
```

## Functions
| Function | Description |
| --- | --- |
| `Damage` | Deals damage. A plain `float` is anonymous; [damage_args](../damage_args/README.md) records who did it and with what. |
| `DamagedEvent` | Fires with a [damage_result](../damage_result/README.md) when health goes down. |

## Related
- [healable](../healable/README.md)
- [Handling health](../../../uefn/04_Gameplay_Platform/HealthPipeline.md)
