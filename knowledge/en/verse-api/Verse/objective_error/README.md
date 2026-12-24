# objective_error
> Summary: The base class for errors that refuse to start, stop or complete an objective.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Progression`

## When to use it
Return it from `CanActivate`, `CanDeactivate` or `CanComplete` on an [objective](../objective/README.md). With one subclass per reason, the caller can tell why it was refused.

## How to use it
An objective that cannot start until it is unlocked, and the side that checks the reason.

(type-checked, v44.10)
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

locked_error := class(objective_error){}

gate_objective := class(objective):
    Locked:locked_error = locked_error{}
    var Unlocked:logic = false

    CanActivate<override>()<reads>:result(void, []objective_error) =
        if (Unlocked?):
            MakeSuccess()
        else:
            MakeError(array{Locked})

TryStart(Goal:gate_objective)<transacts>:void =
    Started := Goal.Activate()
    if (Errors := Started.GetError[]):
        for (Error : Errors, locked_error[Error]):
            Print("Find the key first")
```

## Behavior and notes
Errors come back as an array, so you can return more than one reason.

Some errors come from the engine, for example when you `Activate` twice. They do not cast to your own type, so handle the case where nothing matches.

## Declaration
```verse
# Returned when an objective lifecycle call cannot be honored.
objective_error<native><public> := class<abstract><computes><castable>:
```

## Related
- [objective](../objective/README.md)
- [quest_error](../quest_error/README.md)
