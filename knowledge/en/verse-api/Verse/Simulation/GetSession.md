# Simulation.GetSession

> Summary: Returns the `session` corresponding to the current round.  The result can be used with `weak_map` to implement global variables. Note: may be changed in a future release to return a single instance per game. Round-local behavior should not be relied upon.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Simulation`

## Declaration
```verse
# Returns the `session` corresponding to the current round.  The result can be used with `weak_map` to implement global variables.
# Note: may be changed in a future release to return a single instance per game. Round-local behavior should not be relied upon.
GetSession<native><public>()<reads>:session
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetSession().Environment() (during a play session)` → `env=Edit`

## Example
```verse
using { /Verse.org/Simulation }
var Counts:weak_map(session, int) = map{}
Bump()<transacts>:void =
    if (N := Counts[GetSession()]):
        if (set Counts[GetSession()] = N + 1) {}
    else:
        if (set Counts[GetSession()] = 1) {}
```
