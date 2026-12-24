# health_adjustment_entry
> Summary: An amount of health to change, paired with tags for its kind. It goes into `Entries` of a [damage_event](../damage_event/README.md).
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/HealthPipeline`

## When to use it
The amount is `HealthDelta`. A positive number is damage in a `damage_event` and healing in a `healing_event`; a negative number reverses the direction.

To tell kinds such as "fire" or "fall" apart, derive a class from `tag` and put it into `Categories`.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/Simulation/Tags }

fire_damage_tag := class(tag){}

MakeFireEntry(Amount:float):health_adjustment_entry =
    health_adjustment_entry:
        HealthDelta := Amount
        Categories := array{fire_damage_tag{}}
```

These tags can be read in three places: `CanProcessAdjustment` of a pool, a [modifier](../health_adjustment_modifier/README.md), and the result. In every case the sender attaches them.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# The health delta to apply plus categories describing the adjustment.
health_adjustment_entry<native><public> := class<final><concrete><reads>:
    HealthDelta<native><public>:float = external {}

    Categories<native><public>:[]tag = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `HealthDelta` | `float` | The amount to change. |
| `Categories` | `[]tag` | Tags for the kind. |
