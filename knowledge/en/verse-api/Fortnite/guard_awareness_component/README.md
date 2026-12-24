# guard_awareness_component
> Summary: Tells how alert a guard is and whom it sees as the main threat.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

## When to use it
Good for stealth: show a warning when the player is about to be spotted, or sound an alarm. The list of targets noticed by sight, sound and touch, with its events, is in the parent [npc_awareness_component](../npc_awareness_component/README.md), which other NPCs have as well.

## How to use it
(type-checked, v44.10)
```verse
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

alarm_guard_behavior := class(npc_behavior):
    OnBegin<override>()<suspends>:void =
        if (Npc := GetAgent[], Awareness := Npc.GetComponent[guard_awareness_component]):
            loop:
                Level := Awareness.AlertLevelChangeEvent.Await()
                case (Level):
                    guard_alert_level.Suspicious =>
                        Print("Suspicious")
                    guard_alert_level.Alerted =>
                        Print("Spotted!")
                    guard_alert_level.LostTarget =>
                        Print("Lost the target")
                    _ =>
                        Print("Calm")
```

There are four levels.

| `guard_alert_level` | State |
| --- | --- |
| `Unaware` | Has noticed nobody |
| `Suspicious` | Saw something but has not identified it as an enemy |
| `Alerted` | Has identified an enemy |
| `LostTarget` | Has identified an enemy but lost sight of it |

`AlertLevel` is for the guard as a whole. To tell each player whether they are spotted in a multiplayer island, check them one by one with `GetAlertLevel(Target)`.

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
| Field | Type | Description |
| --- | --- | --- |
| `AlertLevel` | `guard_alert_level` | Current alert level. |
| `AlertLevelChangeEvent` | `listenable(guard_alert_level)` | Sent when the alert level changes. |
| `PrimaryThreat` | `?npc_target_info` | The main threat, or `false`. |
| `PrimaryThreatChangeEvent` | `listenable(npc_target_info)` | Sent when the main threat changes. |
| `DetectedObstacle` | `?entity` | The obstacle it has detected. |
| `DetectObstacleEvent` | `listenable(entity)` | Sent when it detects a new obstacle. |
| `ForgetObstacleEvent` | `listenable(entity)` | Sent when it forgets the obstacle. |

## Functions
| Function | Description |
| --- | --- |
| `GetAlertLevel` | Returns the alert level toward one target. |
