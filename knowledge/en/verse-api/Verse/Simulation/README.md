# Simulation (module-level functions and values)

> Summary: The module with `Sleep`, the time since the world began, access to the current session, and the settings for `@editable`. Almost every Verse file has a `using` for it.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation`

## Functions
| Function | Description |
| --- | --- |
| `Sleep` | Waits for a number of seconds |
| `GetSimulationElapsedTime` | Seconds since the start. Use it to measure elapsed time |
| `GetSession` | The current session, used as the key of a `weak_map(session, …)` |

## Related
- [session](../session/README.md)
- [editable](../editable/README.md)
