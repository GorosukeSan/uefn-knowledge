# health_adjustment_context

> Summary: A context object passed through the adjustment pipeline in the scene_event to provide the instigator and participating entities.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/HealthPipeline`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Instigator` | `var Instigator<native><public>:?entity = external {}` |  |
| `Participants` | `var Participants<native><public>:[]entity = external {}` |  |

## Notes
- Experimental (`@experimental`) feature.
