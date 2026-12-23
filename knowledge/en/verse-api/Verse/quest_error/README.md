# quest_error

> Summary: Returned when a quest membership call cannot be honored.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Progression`

## Declaration
```verse
# Returned when a quest membership call cannot be honored.
quest_error<native><public> := class<abstract><computes><castable>:
```

## Specification (declarations)
- Editor record: when `Join` is done twice with the same participant, the second is an engine-side error (`error(engine;)`). For a refusal by `CanJoin`, your own error returned by the override becomes the result of `Join` as is (`error(1;)`).
- Editor record: `Abandon` without having joined, and `Join` on a quest that is already Complete, are also engine-side errors. A refusal by `CanAbandon` returns your own error (`error(2;)`).
