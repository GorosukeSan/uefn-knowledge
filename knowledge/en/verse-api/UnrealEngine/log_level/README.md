# log_level
> Summary: How important a log line is. Pass it to `Print` on a [log](../log/README.md), as in `?Level := log_level.Warning`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/Diagnostics`

## When to use it
`Normal` is enough most of the time. A line with `Warning` is marked as a warning in the output. Decide on a rule, for example `Warning` for a bad setting the game survives and `Error` for one it cannot, and problems become easier to find.

The global `Print(..., ?Level)` takes the same type.

## Declaration
```verse
# log levels available for various log commands
log_level<native><public> := enum:
    Debug
    Verbose
    Normal
    Warning
    Error
```

## Values
| Value | Description |
| --- | --- |
| `Debug` | Fine detail while investigating. |
| `Verbose` | Detail not needed most of the time. |
| `Normal` | Ordinary records. The default. |
| `Warning` | Something is wrong but the game goes on. |
| `Error` | Cannot continue, or must be fixed. |

## Related
- [log](../log/README.md)
