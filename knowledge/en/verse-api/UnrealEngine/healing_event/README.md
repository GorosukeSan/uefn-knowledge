# healing_event

> Summary: A `scene_event` that heals an entity with a [health_component](../health_component/README.md). Send it with the target's `SendUp`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/HealthPipeline`

## When to use it
Use it for things you gave health through Scene Graph, such as your own targets and enemies. For players, `Heal` of [healable](../../Fortnite/healable/README.md) is shorter.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }

# Returns what took effect
HealTarget(Target:entity, Amount:float):?health_adjustment_result =
    Event := healing_event:
        Context := health_adjustment_context{}
        Entries := array{health_adjustment_entry{HealthDelta := Amount}}
    Target.SendUp(Event)
    Event.Result
```

Put the amount to restore in `HealthDelta` as a positive number. `Result` tells you what really took effect, and stays `false` if the target has no `health_component`.

Full pools are skipped and the healing moves on to the next one. The other details are the same as for [damage_event](../damage_event/README.md).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# A health adjustment delivered as healing; cast to distinguish in OnReceive.
healing_event<native><public> := class(health_adjustment_event):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Related
- [health_adjustment_event (its fields)](../health_adjustment_event/README.md)
