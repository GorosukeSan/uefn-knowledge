# complete_objective_reason
> Summary: The base class for why an objective or quest completed. Pass it to `Complete` and receive it in `OnComplete` and the completion events.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Progression`

## When to use it
Pass [succeed_objective_reason](../succeed_objective_reason/README.md) when the goal was reached and [fail_objective_reason](../fail_objective_reason/README.md) when it can no longer be reached. This class is `<abstract>` and cannot be created directly.

To tell "time up" from "wiped out", make your own reason by inheriting from one of the two. Code that checks for `fail_objective_reason` still matches it.

## How to use it
Check the more specific reasons first.

(type-checked, v44.10)
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

time_up_reason := class(fail_objective_reason){}

ShowResult(Reason:complete_objective_reason):void =
    if (succeed_objective_reason[Reason]):
        Print("Clear")
    else if (time_up_reason[Reason]):
        Print("Time up")
    else:
        Print("Failed")
```

## Behavior and notes
[objective_state](../objective_state/README.md) has no failed state, so this reason is the only sign of success or failure. Keep it when it arrives if you need it later.

## Declaration
```verse
# Why an objective completed.
complete_objective_reason<native><public> := class<abstract><castable>:
```

## Related
- [succeed_objective_reason](../succeed_objective_reason/README.md)
- [fail_objective_reason](../fail_objective_reason/README.md)
- [objective](../objective/README.md)
