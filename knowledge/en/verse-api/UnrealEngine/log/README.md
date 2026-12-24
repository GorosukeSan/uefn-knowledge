# log
> Summary: A class for writing logs with a channel name and a level.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/Diagnostics`

## When to use it
To glance at a value, `Print` is enough. Switch to this when you can no longer tell which part of the game a line came from: each line carries a channel name you can filter by.

It also separates warnings from ordinary records. The level is a [log_level](../log_level/README.md).

## How to use it
Create a subclass of `log_channel` and pass it as `Channel`. The class name becomes the channel name.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Temporary/Diagnostics }

shop_log := class(log_channel){}

shop_service := class:
    Logger:log = log{Channel := shop_log}

    Buy(Price:int, Gold:int):void =
        if (Gold >= Price):
            Logger.Print("Bought for {Price}")
        else:
            Logger.Print("Not enough gold: {Gold} / {Price}", ?Level := log_level.Warning)
```

`Channel` takes the type, not a value, so there is no `{}`.

## Behavior and notes
Output goes to the same place as `Print()`. The channel name has the form `module-class`, and a line with `log_level.Warning` is treated as a warning (v43.12).

Without `?Level`, the level is `DefaultLevel`, which starts as `Normal`.

The functions are `<computes>`, so they work wherever `Print()` does. `PrintCallStack` shows which functions led to the current place. It helps when one function is called from many places and you need to know which one caused a problem.

## Declaration
```verse
@predicts_compatible
# log class to send messages to the default log
log<native><public> := class:
    # Channel class name will be added as a prefix used when printing the message e.g. '[log_channel]: #Message
    Channel<native><public>:subtype(log_channel)

    # Sets the default log level of the displayed message. See log_level enum for more info on log levels. Defaults to log_level.Normal.
    DefaultLevel<native><predicts><public>:log_level = external {}

    # Print `Message` using the given log level.
    (/UnrealEngine.com/Temporary/Diagnostics/log:)Print<public>(Message:string, ?Level:log_level = external {})<computes><predicts>:void = external {}

    # Print `Message` diagnostic using the given log level.
    (/UnrealEngine.com/Temporary/Diagnostics/log:)Print<public>(Message:diagnostic, ?Level:log_level = external {})<computes>:void = external {}

    # Prints the current script call stack using the given log level.
    PrintCallStack<native><public>(?Level:log_level = external {})<computes>:void
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Channel` | `subtype(log_channel)` | The `log_channel` type whose name is attached. Required. |
| `DefaultLevel` | `log_level` | The level used when `?Level` is omitted. |

## Functions
| Function | Description |
| --- | --- |
| `Print` | Writes a string or a `diagnostic` to the log. |
| `PrintCallStack` | Writes the current call stack to the log. |

## Related
- [log_level](../log_level/README.md)
- [Playtesting and logs](../../../uefn/04_Gameplay_Platform/PlaytestVerificationAndLogging.md)
