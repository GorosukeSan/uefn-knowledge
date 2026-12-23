# spark_mode_component

> Summary: component to manage an entity that supports a Spark mode. Spark mode will transform the entity into a floating spark. The entity will enter `spark mode` whenever it enters impassable terrain or to reduce visual clutter.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# component to manage an entity that supports a Spark mode.
# Spark mode will transform the entity into a floating spark.
# The entity will enter `spark mode` whenever it enters impassable terrain or to reduce visual clutter.
spark_mode_component<native><public> := class<final_super><epic_internal>(component):
    # Automatic switching in and out of spark mode can be turned off, forcing spark mode always, by setting this value to true.
    var SparkModeAlwaysActive<public>:logic = external {}

    # Signaled when the Sidekick enters spark mode.
    BeginSparkModeEvent<native><public>:listenable(tuple()) = external {}

    # Signaled when the Sidekick exits spark mode
    EndSparkModeEvent<native><public>:listenable(tuple()) = external {}
```

- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `SparkModeAlwaysActive` | `var SparkModeAlwaysActive<public>:logic = external {}` | Automatic switching in and out of spark mode can be turned off, forcing spark mode always, by setting this value to true. |
| `BeginSparkModeEvent` | `BeginSparkModeEvent<native><public>:listenable(tuple()) = external {}` | Signaled when the Sidekick enters spark mode. |
| `EndSparkModeEvent` | `EndSparkModeEvent<native><public>:listenable(tuple()) = external {}` | Signaled when the Sidekick exits spark mode |

## Notes
- Cannot be used from user code because of `<epic_internal>`.
