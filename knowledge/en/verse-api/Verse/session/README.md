# session

> Summary: Type for which there is a single instance per round.  Use `GetSession` to get the current round's `session` instance. May be used with `weak_map` to implement global variables. Note: may be changed in a future release to a single instance per game. Round-local behavior should not be relied upon.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Simulation`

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

## Specification
- In UEFN, `GetSession().Environment()` returned `Edit` (partially verified).

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.

## Example
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Input }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

var RoundCounts:weak_map(session, int) = map{}

CountRound():void =
    S := GetSession()
    if (set RoundCounts[S] = 1) {}
```
