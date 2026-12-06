# session

> Summary: Type for which there is a single instance per round.  Use `GetSession` to get the current round's `session` instance. May be used with `weak_map` to implement global variables. Note: may be changed in a future release to a single instance per game. Round-local behavior should not be relied upon.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Simulation`

## Declaration
```verse
# Type for which there is a single instance per round.  Use `GetSession` to get the current round's `session` instance. May be used with `weak_map` to implement global variables.
# Note: may be changed in a future release to a single instance per game. Round-local behavior should not be relied upon.
session<native><public> := class<unique><module_scoped_var_weak_map_key><epic_internal>:
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Environment](Environment.md) (extension) |  |

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.
