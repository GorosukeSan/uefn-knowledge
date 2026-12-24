# health_adjustment_event
> Summary: The shared contents of [damage_event](../damage_event/README.md) and [healing_event](../healing_event/README.md). Those two are what you create.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/HealthPipeline`

## When to use it
Fill in `Context` (who) and `Entries` (how much) before sending, and read `Result` afterwards. `Modifiers` holds multipliers for **this one event**, such as "this hit is a critical, times two". Permanent effects such as armor go on the receiving [health_component](../health_component/README.md).

You write this type name mainly when `OnReceive` should handle damage and healing together. Casting with `health_adjustment_event[SceneEvent]` matches both; `damage_event[SceneEvent]` matches damage only.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Adjustments are scene events: senders build them and deliver with entity.SendUp;
# receivers (health_component) process them in OnReceive.
# Modifiers is the event LAYER stack, supplied by the sender (gather from participants
# however your game sees fit) before the event is sent.
health_adjustment_event<native><public> := class<abstract><epic_internal>(scene_event):
    Context<native><public>:health_adjustment_context = external {}

    Entries<native><public>:[]health_adjustment_entry = external {}

    var Modifiers<public>:health_adjustment_modifier_stack = external {}

    var Result<native><public>:?health_adjustment_result = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Context` | `health_adjustment_context` | Who caused it. |
| `Entries` | `[]health_adjustment_entry` | The amounts to change. |
| `Modifiers` | `health_adjustment_modifier_stack` | Multipliers for this event only. Set them before sending. |
| `Result` | `?health_adjustment_result` | What took effect. `false` until processed. |
