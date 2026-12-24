# roly_poly

> Summary: The Roly Poly itself, spawned by [roly_poly_spawner_device](../roly_poly_spawner_device/README.md). You can change its health and energy.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
You do not create it yourself. Get it from the spawner with `GetActiveRolyPoly[]?`. Use it to work with the current one: heal it during a ride, or give a signal when it is weak.

## How to use it
Touching the water station restores the Roly Poly's energy and health.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

water_station_device := class(creative_device):

    @editable
    StationTrigger:trigger_device = trigger_device{}

    @editable
    Spawner:roly_poly_spawner_device = roly_poly_spawner_device{}

    OnBegin<override>()<suspends>:void =
        loop:
            StationTrigger.TriggeredEvent.Await()
            # Get the current one each time
            if (RolyPoly := Spawner.GetActiveRolyPoly[]?):
                set RolyPoly.Energy = 100.0
                RolyPoly.SetHealth(RolyPoly.GetMaxHealth())
```

The code gets it from `GetActiveRolyPoly` every time because after fleeing or respawning it is a different one. If you kept it in a field, you would be working with one that is gone.

### Frightening and soothing
`SetFrightened(true, option{Agent})` frightens it and `false` soothes it. The person you pass arrives in the spawner's `FrightenEvent` or `SootheEvent` (v44.00). With a rider on, it throws them off and curls up after landing, so the event may take a few seconds.

## Behavior and notes
- `SetHealth` cannot make it 0. `SetHealth(0.0)` left it at 1 (v44.00). To send it away, call `Dismiss` on the spawner.
- Its default health was 800 (v44.00). `SetMaxHealth` scales the current health by the same ratio.
- Damage dealt with `Damage` does not throw the rider off. A negative amount does not heal.
- When `Heal` and `Damage` were called from code in v44.00, the health changed but `HealedEvent` and `DamagedEvent` did not arrive. Start effects for changes made in code right where you make them.

## Declaration
```verse
# Roly Poly spawned from the 'roly_poly_spawner_device'
roly_poly<public> := class<concrete><final>(positional, healthful, healable, damageable):
    # Returns the transform of the Roly Poly
    GetTransform<override>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)transform = external {}

    # Returns the health state of the Roly Poly. This value will be between 0.0 and 'GetMaxHealth'
    GetHealth<override>()<transacts>:float = external {}

    # Sets the health state of the Roly Poly to 'Health'.
    #  * Health state will be clamped between 1.0 and 'GetMaxHealth'.
    #  * Health state cannot be directly set to 0.0. To eliminate the Roly Poly, use the 'Dismiss' function on the spawner instead.
    SetHealth<override>(Health:float)<transacts>:void = external {}

    # Returns the maximum health of the Roly Poly. This value will be between 1.0 and 9999.0.
    GetMaxHealth<override>()<transacts>:float = external {}

    # Sets the maximum health state of the Roly Poly.
    #  * MaxHealth will be clamped between 1.0 and 9999.0.
    #  * Current health state will be scaled up or down based on the scale difference between the old and new MaxHealth state.
    SetMaxHealth<override>(MaxHealth:float)<transacts>:void = external {}

    # Heal the Roly Poly anonymously by 'Amount'. Setting 'Amount' to less than 0 will cause no healing.
    # Use 'Heal(:healing_args):void' when healing is being applied from a known instigator and source.
    Heal<override>(Amount:float):void = external {}

    # Heal the Roly Poly by 'Args.Amount'. Setting 'Amount' to less than 0 will cause no healing.
    Heal<override>(Args:healing_args):void = external {}

    # Signaled when healing is applied to the Roly Poly.
    HealedEvent<override>():listenable(healing_result) = external {}

    # Damage the Roly Poly anonymously by 'Amount'. Setting 'Amount' to less than 0 will cause no damage.
    # Use 'Damage(:damage_args):void' when damage is being applied from a known instigator and source.
    # Damage caused by events will not cause players to be bucked from the Roly Poly.
    Damage<override>(Amount:float):void = external {}

    # Damage the Roly Poly by 'Args.Amount'. Setting 'Amount' to less than 0 will cause no damage.
    # Damage caused by events will not cause players to be bucked from the Roly Poly.
    Damage<override>(Args:damage_args):void = external {}

    # Signaled when damage is applied to the Roly Poly.
    DamagedEvent<override>():listenable(damage_result) = external {}

    # Set/Get the Energy level of the spawned Roly Poly.
    # Energy will be clamped to 0 - 100.
    var Energy<public>:float = external {}

    # Set the Frightened status of the Roly Poly.
    #  * Setting to true will frighten the Roly Poly.
    #  * Setting to false will soothe the Roly Poly.
    #  * An 'agent' can be provided and will be passed back as the signaled events 'agent'.
    #  * Depending on the state the Roly Poly is in, it may take a few seconds for the FrightenedEvent to be signaled. Ex. When a player is in the Roly Poly, it will buck the player and enter the frightened state when it lands on solid ground.
    SetFrightened<public>(Frightened:logic, Agent:?agent):void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Energy` | `float` | Its energy (0-100). |

## Functions
| Function | Description |
| --- | --- |
| `GetTransform` | Returns its current transform. |
| `GetHealth` | Returns its current health. |
| `SetHealth` | Sets the current health (1 to the maximum). |
| `GetMaxHealth` | Returns the maximum health. |
| `SetMaxHealth` | Sets the maximum health (1-9999) and scales the current health. |
| `Heal` | Heals it. Pass `healing_args` to include who did it. |
| `HealedEvent` | Sends a [healing_result](../healing_result/README.md) when it is healed. |
| `Damage` | Damages it. Pass `damage_args` to include who did it. |
| `DamagedEvent` | Sends a [damage_result](../damage_result/README.md) when it is damaged. |
| `SetFrightened` | Frightens or soothes it. You can pass the person responsible. |
