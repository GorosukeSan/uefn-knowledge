# health_adjustment_event

> Summary: Adjustments are scene events: senders build them and deliver with entity.SendUp; receivers (health_component) process them in OnReceive. Modifiers is the event LAYER stack, supplied by the sender (gather from participants however your game sees fit) before the event is sent.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/HealthPipeline`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Context` | `Context<native><public>:health_adjustment_context = external {}` |  |
| `Entries` | `Entries<native><public>:[]health_adjustment_entry = external {}` |  |
| `Modifiers` | `var Modifiers<public>:health_adjustment_modifier_stack = external {}` |  |
| `Result` | `var Result<native><public>:?health_adjustment_result = external {}` |  |

## Notes
- Experimental (`@experimental`) feature. Cannot be used directly from user code because of `<epic_internal>`.
