# roly_poly

> Summary: Roly Poly spawned from the 'roly_poly_spawner_device'
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Energy` | `var Energy<public>:float = external {}` | Set/Get the Energy level of the spawned Roly Poly. Energy will be clamped to 0 - 100. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetTransform](GetTransform.md) | Returns the transform of the Roly Poly |
| [GetHealth](GetHealth.md) | Returns the health state of the Roly Poly. This value will be between 0.0 and 'GetMaxHealth' |
| [SetHealth](SetHealth.md) | Sets the health state of the Roly Poly to 'Health'. * Health state will be clamped between 1.0 and 'GetMaxHealth'. * Hea |
| [GetMaxHealth](GetMaxHealth.md) | Returns the maximum health of the Roly Poly. This value will be between 1.0 and 9999.0. |
| [SetMaxHealth](SetMaxHealth.md) | Sets the maximum health state of the Roly Poly. * MaxHealth will be clamped between 1.0 and 9999.0. * Current health sta |
| [Heal](Heal.md) | Heal the Roly Poly anonymously by 'Amount'. Setting 'Amount' to less than 0 will cause no healing. Use 'Heal(:healing_ar |
| [HealedEvent](HealedEvent.md) | Signaled when healing is applied to the Roly Poly. |
| [Damage](Damage.md) | Damage the Roly Poly anonymously by 'Amount'. Setting 'Amount' to less than 0 will cause no damage. Use 'Damage(:damage_ |
| [DamagedEvent](DamagedEvent.md) | Signaled when damage is applied to the Roly Poly. |
| [SetFrightened](SetFrightened.md) | Set the Frightened status of the Roly Poly. * Setting to true will frighten the Roly Poly. * Setting to false will sooth |
