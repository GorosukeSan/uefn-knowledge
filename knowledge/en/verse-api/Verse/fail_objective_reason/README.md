# fail_objective_reason
> Summary: The reason meaning the goal can no longer be reached. Use it for running out of time or being wiped out.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Progression`

## When to use it
Pass it to `Complete` on an [objective](../objective/README.md) or [quest](../quest/README.md). There is no `Fail` function; failing is a completion with this reason.

(type-checked, v44.10)
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

# Completes the goal as a failure if it is not done when time runs out
FailAfter(Goal:objective, Seconds:float)<suspends>:void =
    race:
        Goal.CompleteEvent.Await()
        block:
            Sleep(Seconds)
            if (Goal.State <> objective_state.Complete):
                Goal.Complete(fail_objective_reason{})
```

The state becomes `Complete`, the same as on success. A `basic_quest` that ends with this reason grants no rewards. Inherit from this class to tell different kinds of loss apart.

## Declaration
```verse
# The objective's work can no longer be accomplished.
fail_objective_reason<native><public> := class(complete_objective_reason):
```

## Related
- [complete_objective_reason](../complete_objective_reason/README.md)
- [succeed_objective_reason](../succeed_objective_reason/README.md)
