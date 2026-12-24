# health_pool_tag
> Summary: A name tag for a health pool. Make one derived class per kind.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/HealthPipeline`

## When to use it
(type-checked, v44.10)
```verse
using { /UnrealEngine.com/HealthPipeline }

shield_tag := class(health_pool_tag){}
body_tag := class(health_pool_tag){}

# Returns the remaining shield. Fails if there is no shield pool
GetShieldValue(Health:health_component)<transacts><decides>:float =
    Health.GetHealthPool[shield_tag].CurrentValue
```

Put it into `Tag` of a [health_pool_entry](../health_pool_entry/README.md), and `Health.GetHealthPool[shield_tag]` returns that pool. Indexes shift when you add another pool, so always use the tag.

Player characters use the tags in `/Fortnite.com/FortHealthPipeline`, such as `fort_health_tag`.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Pool identity: define one subclass per pool type and set an instance as the pool's Tag.
# Conditional matching and result entries reference pools by it.
health_pool_tag<native><public> := class(tag):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)
