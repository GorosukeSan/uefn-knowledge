# log

> Summary: log class to send messages to the default log
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/Diagnostics`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Channel` | `Channel<native><public>:subtype(log_channel)` | Channel class name will be added as a prefix used when printing the message e.g. '[log_channel]: #Message |
| `DefaultLevel` | `DefaultLevel<native><predicts><public>:log_level = external {}` | Sets the default log level of the displayed message. See log_level enum for more info on log levels. Defaults to log_level.Normal. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Print](Print.md) | Print `Message` using the given log level. |
| [PrintCallStack](PrintCallStack.md) | Prints the current script call stack using the given log level. |
