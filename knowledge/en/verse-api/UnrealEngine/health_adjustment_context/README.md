# health_adjustment_context
> Summary: Says who caused damage or healing. It goes into `Context` of a [damage_event](../damage_event/README.md) or [healing_event](../healing_event/README.md).
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/HealthPipeline`

## When to use it
`health_component` itself ignores the contents. They are for your code that scores eliminations and for a [modifier](../health_adjustment_modifier/README.md) that checks the attacker's buffs. Damage works without it, so fill in `Instigator` from the start; otherwise you find out later that nobody knows who did it.

Put the attacker into `Instigator`, not the weapon or projectile. With a weapon, the receiver has to trace its owner.

`OnDamaged` delivers only the result, without this `Context`. To know who defeated the target, record it where you send the event or inside a modifier.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# A context object passed through the adjustment pipeline in the scene_event
# to provide the instigator and participating entities.
health_adjustment_context<native><public> := class<concrete>:
    var Instigator<native><public>:?entity = external {}

    var Participants<native><public>:[]entity = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Instigator` | `?entity` | The entity that caused it. |
| `Participants` | `[]entity` | Other entities involved. Called `Contributors` until v43.12. |
