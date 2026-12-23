# guard_awareness_component

> Summary: Fortnite Guard perception management
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3900}
# Fortnite Guard perception management
guard_awareness_component<native><public> := class<final_super><epic_internal>(npc_awareness_component):
    # Potentially detected obstacle.
    var<private> DetectedObstacle<native><public>:?entity = external {}

    # Event when a new obstacle is detected.
    DetectObstacleEvent<native><public>:listenable(entity) = external {}

    # Event when the current obstacle was forgotten.
    ForgetObstacleEvent<native><public>:listenable(entity) = external {}

    # Information about the primary threat.
    var<private> PrimaryThreat<native><public>:?npc_target_info = external {}

    # Event when the primary threat has changed.
    PrimaryThreatChangeEvent<native><public>:listenable(npc_target_info) = external {}

    # Current alert level.
    var<private> AlertLevel<native><public>:guard_alert_level = external {}

    # Event when the alert level has changed.
    AlertLevelChangeEvent<native><public>:listenable(guard_alert_level) = external {}

    # Get the current alert level for a specific target.
    GetAlertLevel<native><public>(Target:entity)<reads>:guard_alert_level
```

- `@available {MinUploadedAtFNVersion := 3900}` (usable in projects uploaded with v39.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `DetectedObstacle` | `var<private> DetectedObstacle<native><public>:?entity = external {}` | Potentially detected obstacle. |
| `DetectObstacleEvent` | `DetectObstacleEvent<native><public>:listenable(entity) = external {}` | Event when a new obstacle is detected. |
| `ForgetObstacleEvent` | `ForgetObstacleEvent<native><public>:listenable(entity) = external {}` | Event when the current obstacle was forgotten. |
| `PrimaryThreat` | `var<private> PrimaryThreat<native><public>:?npc_target_info = external {}` | Information about the primary threat. |
| `PrimaryThreatChangeEvent` | `PrimaryThreatChangeEvent<native><public>:listenable(npc_target_info) = external {}` | Event when the primary threat has changed. |
| `AlertLevel` | `var<private> AlertLevel<native><public>:guard_alert_level = external {}` | Current alert level. |
| `AlertLevelChangeEvent` | `AlertLevelChangeEvent<native><public>:listenable(guard_alert_level) = external {}` | Event when the alert level has changed. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetAlertLevel](GetAlertLevel.md) | Get the current alert level for a specific target. |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
