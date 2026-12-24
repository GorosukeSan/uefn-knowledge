# guard_alert_level

> Summary: Four levels that describe how much a guard has noticed.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

## What the values mean
| Value | The guard |
| --- | --- |
| `Unaware` | Has not noticed any enemy |
| `Suspicious` | Has seen an enemy but does not know it is one yet |
| `Alerted` | Has identified an enemy |
| `LostTarget` | Has identified an enemy but can no longer see it |

## How to use it
You receive it from [guard_awareness_component](../guard_awareness_component/README.md). Use `AlertLevelChangeEvent` to react at the moment it changes, `AlertLevel` to read the current value, and `GetAlertLevel(target)` for the alertness toward one particular target. That page also has a full sample that branches on each level.

To show the highest level among several guards, you need a function that turns the level into a number, because `enum` values cannot be compared by size.

```verse
# Higher means more dangerous
GetDanger(Level:guard_alert_level)<computes>:int =
    case (Level):
        guard_alert_level.Unaware => 0
        guard_alert_level.Suspicious => 1
        guard_alert_level.LostTarget => 2
        guard_alert_level.Alerted => 3
```

`LostTarget` does not mean the guard has given up, only that it lost sight of the target. Wait for `Unaware` before telling players they got away.

For guards from a [guard_spawner_device](../guard_spawner_device/README.md), you can receive the same four changes without this type through `SuspiciousEvent`, `AlertedEvent`, `TargetLostEvent` and `UnawareEvent`.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3900}
# The different alert levels of a Fortnite Guard.
guard_alert_level<native><public> := enum:
    # The guard has not detected any hostile target.
    Unaware
    # The guard has seen a hostile target but hasn't identified it yet.
    Suspicious
    # The guard has identified a hostile target but can't see it any more.
    LostTarget
    # The guard has identified a hostile target.
    Alerted
```

- `@available {MinUploadedAtFNVersion := 3900}` (usable in projects uploaded with v39.00 or later)

## Related
- [guard_awareness_component](../guard_awareness_component/README.md)
- [guard_spawner_device](../guard_spawner_device/README.md)
