# spark_mode_component

> Summary: Controls how a Sidekick turns into a floating spark: watch for it, or keep it that way.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

## When to use it
A Sidekick becomes a spark by itself when it enters impassable terrain or to reduce visual clutter. To keep it a spark all the time, set `SparkModeAlwaysActive` to `true`. That suits narrow mazes and shootouts where it should not block the view.

```verse
KeepSpark(Sidekick:entity):void =
    if (Spark := Sidekick.GetComponent[spark_mode_component]):
        set Spark.SparkModeAlwaysActive = true
```

To add an effect at the moment it changes, wait for the two events. You cannot create and add this component yourself; get it from the Sidekick's entity with `GetComponent`.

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
| Field | Type | Description |
| --- | --- | --- |
| `SparkModeAlwaysActive` | `logic` | `true` keeps the spark form at all times. |
| `BeginSparkModeEvent` | `listenable(tuple())` | Fires when it becomes a spark. |
| `EndSparkModeEvent` | `listenable(tuple())` | Fires when it returns to normal. |

## Related
- [sidekick_component](../sidekick_component/README.md)
