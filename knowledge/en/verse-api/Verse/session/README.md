# session
> Summary: Stands for the current round. Get it with `GetSession()` and use it as a `weak_map` key to make a variable that exists once per island.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation`

## How to use it
Verse has no ordinary global variable that can be changed from anywhere. Instead, put a `weak_map` with `session` as the key into a module.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

# Coins collected by everyone in this round
var TeamCoins:weak_map(session, int) = map{}

AddTeamCoins(Amount:int):void =
    Session := GetSession()
    Current := TeamCoins[Session] or 0
    if (set TeamCoins[Session] = Current + Amount) {}

GetTeamCoins():int =
    TeamCoins[GetSession()] or 0
```

A new round has a different `session`, so the old value no longer applies and reading starts from `or 0`. To keep records per player, use save data with `player` as the key.

## Behavior and notes
### Do not depend on it being per round
It is per round today, but the digest says it may become one per game in the future. For a value that must return to 0 at the start of a round, set it yourself instead of counting on it to disappear.

### Knowing where you are running
`Environment()` tells whether this is a session started from UEFN, a playtest or the published island ([session_environment](../session_environment/README.md)). Use it to hide debug displays in the published version.

## Declaration
```verse
# Type for which there is a single instance per round.  Use `GetSession` to get the current round's `session` instance. May be used with `weak_map` to implement global variables.
# Note: may be changed in a future release to a single instance per game. Round-local behavior should not be relied upon.
session<native><public> := class<unique><module_scoped_var_weak_map_key><epic_internal>:

@available {MinUploadedAtFNVersion := 3800}
(Session:session).Environment<native><public>()<transacts>:session_environment
```

## Functions
| Function | Description |
| --- | --- |
| `Environment` (extension) | Returns what kind of session this is. |

## Related
- [weak_map](../../../verse-language/weak_map.md)
- [Choosing weak_map scopes](../../../uefn/01_VerseLanguage/WeakMapScopes.md)
