# task.Concurrency_task_Variance

> Summary: task.Concurrency_task_Variance
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Concurrency`

## Declaration
```verse
(/Verse.org/Concurrency/task:)Concurrency_task_Variance<private>():tuple(t) = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Notes
- Cannot be called from user code because of `<private>`.
