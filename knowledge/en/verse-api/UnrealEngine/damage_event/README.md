# damage_event
> Summary: A `scene_event` that damages an entity with a [health_component](../health_component/README.md). Send it with `SendUp` of the target.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/HealthPipeline`

## How to use it
(type-checked, v44.10)
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }

# Attacker deals Amount damage to Target. Returns what took effect
Attack(Target:entity, Attacker:entity, Amount:float):?health_adjustment_result =
    Event := damage_event:
        Context := health_adjustment_context{Instigator := option{Attacker}}
        Entries := array{health_adjustment_entry{HealthDelta := Amount}}
    Target.SendUp(Event)
    Event.Result
```

`HealthDelta` is the amount to take away, as a positive number. A negative number heals, but [healing_event](../healing_event/README.md) is easier to read for that.

The returned `Event.Result` is what actually took effect. It stays `false` if the target has no `health_component`.

## Behavior and notes
### Do not rely on what SendUp returns
The `logic` from `SendUp` means "someone handled it". It was right for custom entities, but for player characters it was `false` even when health went down. For players, compare `GetHealth()` before and after ([health](../../../uefn/04_Gameplay_Platform/HealthPipeline.md)).

### From the part that was hit up to the parent
The event climbs toward the parents and stops at the first `health_component`. Make the head and arms separate child entities, send the event to the one that was hit, and the health of the body goes down. For double damage on the head, look at the part and change `HealthDelta` on the sending side.

### Several kinds in one event
`Entries` is an array, so one event can carry "30 slash and 10 fire". With tags in `Categories`, reductions on the receiving side can work per kind.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# A health adjustment delivered as damage; cast to distinguish in OnReceive.
damage_event<native><public> := class(health_adjustment_event):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Related
- [healing_event](../healing_event/README.md)
- [health_adjustment_event (its fields)](../health_adjustment_event/README.md)
