# health_pool_entry

> Summary: A pool of health that can be damaged and/or healed. Pool identifier is the Tag: define one health_pool_tag subclass per pool type (e.g. shields_pool_tag := class(health_pool_tag)) - conditional matching and result entries reference pools by that tag. Pools carry their own modifier stacks, evaluated as the pool LAYER.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/HealthPipeline`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# A pool of health that can be damaged and/or healed.
# Pool identifier is the Tag: define one health_pool_tag subclass per pool type
# (e.g. shields_pool_tag := class(health_pool_tag)) - conditional matching and result entries
# reference pools by that tag. Pools carry their own modifier stacks, evaluated as the pool LAYER.
health_pool_entry<native><public> := class<concrete><unique>:
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `CurrentValue` `@editable` | `var CurrentValue<native><public>:float = external {}` |  |
| `MaxValue` `@editable` | `var MaxValue<native><public>:float = external {}` |  |
| `Tag` `@editable` | `Tag<native><public>:health_pool_tag = external {}` | The pool's identity tag; fixed at setup (non-var) so identity cannot change while the pool is live. |
| `DamageModifiers` | `var DamageModifiers<public>:health_adjustment_modifier_stack = external {}` | Pool-layer damage modifier stack. |
| `HealingModifiers` | `var HealingModifiers<public>:health_adjustment_modifier_stack = external {}` | Pool-layer healing modifier stack. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [CanProcessAdjustment](CanProcessAdjustment.md) | Gates whether this pool processes an adjustment entry; the default processes everything - override for pool-specific rul |

## Notes
- Experimental (`@experimental`) feature.
