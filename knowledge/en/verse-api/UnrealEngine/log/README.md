# log

> Summary: log class to send messages to the default log
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/Diagnostics`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@predicts_compatible
# log class to send messages to the default log
log<native><public> := class:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Channel` | `Channel<native><public>:subtype(log_channel)` | Channel class name will be added as a prefix used when printing the message e.g. '[log_channel]: #Message |
| `DefaultLevel` | `DefaultLevel<native><public>:log_level = external {}` | Sets the default log level of the displayed message. See log_level enum for more info on log levels. Defaults to log_level.Normal. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Print](Print.md) | Print `Message` using the given log level. |
| [PrintCallStack](PrintCallStack.md) | Prints the current script call stack using the given log level. |
