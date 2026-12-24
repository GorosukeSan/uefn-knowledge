# Simulation.GetSession

> Summary: Returns the current session. Use it as the key of a `weak_map(session, …)` to keep one value you can read from anywhere.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation`

## How to use it
The only `var` you can put directly in a module is a `weak_map`. So you store a single value with the session as the key.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

var RoundCounts:weak_map(session, int) = map{}

GetRoundCount()<transacts>:int =
    if (Count := RoundCounts[GetSession()]):
        Count
    else:
        0

AddRound():void =
    if (set RoundCounts[GetSession()] = GetRoundCount() + 1):
        Print("round {GetRoundCount()}")
```

When there is more to keep, make one class to hold it all rather than adding more maps.

## Behavior and notes
It corresponds to the current round for now, and may change to a single one per game. Do not rely on values disappearing between rounds. If you want them cleared, reset them yourself at the start of a round.

## Declaration
```verse
# Returns the `session` corresponding to the current round.  The result can be used with `weak_map` to implement global variables.
# Note: may be changed in a future release to return a single instance per game. Round-local behavior should not be relied upon.
GetSession<native><public>()<reads>:session
```

## Related
- [session](../session/README.md)
- [Choosing a weak_map key](../../../uefn/01_VerseLanguage/WeakMapScopes.md)
