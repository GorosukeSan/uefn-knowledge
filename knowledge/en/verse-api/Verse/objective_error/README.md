# objective_error

> Summary: Returned when an objective lifecycle call cannot be honored.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Progression`

## Declaration
```verse
# Returned when an objective lifecycle call cannot be honored.
objective_error<native><public> := class<abstract><computes><castable>:
```

## Specification (declarations)
- Editor record: when the default `Activate` is called twice, the second error is 1 error created by the engine, not your own derived one (`error(engine;)`). For a refusal by `CanActivate`, your own error returned by the override becomes the result of `Activate` as is (`error(1;)`).
- Editor record: engine-side refusals, such as calling `Deactivate` while not started or `Activate` after Complete, are also 1 `engine` error. For refusals by `CanDeactivate` / `CanComplete`, your own error is returned as is.
