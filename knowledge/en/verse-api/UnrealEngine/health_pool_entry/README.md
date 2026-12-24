# health_pool_entry
> Summary: One bar of health. Make one each for health, shield, armor and so on, and add them with `AddHealthPool` of a [health_component](../health_component/README.md).
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/HealthPipeline`

## How to use it
An enemy with a shield that poison passes through, and ordinary health.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }

shield_tag := class(health_pool_tag){}
body_tag := class(health_pool_tag){}
poison_tag := class(tag){}

shield_pool := class(health_pool_entry):
    # Skip this pool for poison
    CanProcessAdjustment<override>(Adjustment:health_adjustment_entry)<decides><reads>:void =
        PoisonTags := for (Category : Adjustment.Categories, Poison := poison_tag[Category]) { Poison }
        PoisonTags.Length = 0

# Attach this to the entity with the health_component
enemy_health_component := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if:
            Health := Entity.GetComponent[health_component]
            # Do not add them twice when the entity re-enters the scene
            not Health.GetHealthPool[body_tag]
        then:
            Health.AddHealthPool(shield_pool{Tag := shield_tag{}, CurrentValue := 50.0, MaxValue := 50.0})
            Health.AddHealthPool(health_pool_entry{Tag := body_tag{}, CurrentValue := 100.0, MaxValue := 100.0})
```

Pools take damage in the order you added them. A pool whose `CanProcessAdjustment` fails is skipped, so poison goes straight to the health. That is not the same as blocking it completely; for invincibility, use a [modifier](../health_adjustment_modifier/README.md) that returns 0.

## Behavior and notes
`Tag` cannot change after creation. It is how you find the pool with `GetHealthPool[shield_tag]`, so prepare a separate class for each kind.

You can `set` `CurrentValue` and `MaxValue` directly, but then `OnDamaged` and `OnDied` are not sent. Do that only for things like raising the maximum, and send a [damage_event](../damage_event/README.md) to take health away.

`CanProcessAdjustment` succeeds for a pool at 0 as well (v44.00). It does not tell you whether anything is left.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# A pool of health that can be damaged and/or healed.
# Pool identifier is the Tag: define one health_pool_tag subclass per pool type
# (e.g. shields_pool_tag := class(health_pool_tag)) - conditional matching and result entries
# reference pools by that tag. Pools carry their own modifier stacks, evaluated as the pool LAYER.
health_pool_entry<native><public> := class<concrete><unique>:
    @editable
    var CurrentValue<native><public>:float = external {}

    @editable
    var MaxValue<native><public>:float = external {}

    @editable
    # The pool's identity tag; fixed at setup (non-var) so identity cannot
    #  change while the pool is live.
    Tag<native><public>:health_pool_tag = external {}

    # Pool-layer damage modifier stack.
    var DamageModifiers<public>:health_adjustment_modifier_stack = external {}

    # Pool-layer healing modifier stack.
    var HealingModifiers<public>:health_adjustment_modifier_stack = external {}

    # Gates whether this pool processes an adjustment entry; the default
    #  processes everything - override for pool-specific rules (e.g. shields
    #  refuse Penetrating entries).
    CanProcessAdjustment<public>(Adjustment:health_adjustment_entry)<decides><reads>:void = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `CurrentValue` | `float` | Current value. |
| `MaxValue` | `float` | Maximum value. |
| `Tag` | `health_pool_tag` | Tag that identifies the pool (derived from [health_pool_tag](../health_pool_tag/README.md)). |
| `DamageModifiers` | `health_adjustment_modifier_stack` | Damage multipliers for this pool only. |
| `HealingModifiers` | `health_adjustment_modifier_stack` | Healing multipliers for this pool only. |

## Functions
| Function | Description |
| --- | --- |
| `CanProcessAdjustment` | Succeeds if this pool should take the change. Failing passes it to the next pool. Made to be overridden. |

## Related
- [Health](../../../uefn/04_Gameplay_Platform/HealthPipeline.md)
