# fail_objective_reason

> Summary: The objective's work can no longer be accomplished.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Progression`

## Declaration
```verse
# The objective's work can no longer be accomplished.
fail_objective_reason<native><public> := class(complete_objective_reason):
```

## Specification (declarations)
- Editor record: when passed to `Complete(...)`, the reason of `OnComplete` arrives as `fail`.
