# npc_awareness_component

> Summary: Fortnite NPC perception management
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3900}
# Fortnite NPC perception management
npc_awareness_component<native><public> := class<final_super><epic_internal>(component):
    # Information about all detected targets.
    var<private> DetectedTargets<native><public>:[]npc_target_info = external {}

    # Event when a target was detected.
    DetectTargetEvent<native><public>:listenable(npc_target_info) = external {}

    # Event when a target was forgotten.
    ForgetTargetEvent<native><public>:listenable(entity) = external {}

    # Event when a target is seen. Sight sense must be active.
    SeeTargetEvent<native><public>:listenable(npc_target_info) = external {}

    # Event when a target is heard. Hearing sense must be active.
    HearTargetEvent<native><public>:listenable(npc_target_info) = external {}

    # Event when a target is touched. Touch sense must be active.
    TouchTargetEvent<native><public>:listenable(npc_target_info) = external {}
```

- `@available {MinUploadedAtFNVersion := 3900}` (usable in projects uploaded with v39.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `DetectedTargets` | `var<private> DetectedTargets<native><public>:[]npc_target_info = external {}` | Information about all detected targets. |
| `DetectTargetEvent` | `DetectTargetEvent<native><public>:listenable(npc_target_info) = external {}` | Event when a target was detected. |
| `ForgetTargetEvent` | `ForgetTargetEvent<native><public>:listenable(entity) = external {}` | Event when a target was forgotten. |
| `SeeTargetEvent` | `SeeTargetEvent<native><public>:listenable(npc_target_info) = external {}` | Event when a target is seen. Sight sense must be active. |
| `HearTargetEvent` | `HearTargetEvent<native><public>:listenable(npc_target_info) = external {}` | Event when a target is heard. Hearing sense must be active. |
| `TouchTargetEvent` | `TouchTargetEvent<native><public>:listenable(npc_target_info) = external {}` | Event when a target is touched. Touch sense must be active. |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
