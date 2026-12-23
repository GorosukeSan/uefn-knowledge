# complete_objective_reason

> Summary: Why an objective completed.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Progression`

## Declaration
```verse
# Why an objective completed.
complete_objective_reason<native><public> := class<abstract><castable>:
```

## Specification (declarations)
- Editor record: the reason passed to `Complete` reaches `OnComplete` as is (`fail`, `succeed`). For a quest, the same reason also reaches participant and collection.
- Editor record: doing `Complete` with `fail` on an objective once completed with `succeed` gives `ok`, `OnComplete(fail)` is called again, and `State` stays `Complete`.
