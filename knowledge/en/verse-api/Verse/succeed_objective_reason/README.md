# succeed_objective_reason
> Summary: The reason meaning the goal was reached.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Progression`

## When to use it
Pass it when completing an [objective](../objective/README.md) or [quest](../quest/README.md), as in `Goal.Complete(succeed_objective_reason{})`. The receiver checks whether `succeed_objective_reason[Data.Reason]` succeeds.

`basic_quest` grants its rewards only when it ends with this reason. An example of the receiving side is in [complete_objective_reason](../complete_objective_reason/README.md).

## Declaration
```verse
# The objective's work was accomplished.
succeed_objective_reason<native><public> := class(complete_objective_reason):
```

## Related
- [complete_objective_reason](../complete_objective_reason/README.md)
- [fail_objective_reason](../fail_objective_reason/README.md)
