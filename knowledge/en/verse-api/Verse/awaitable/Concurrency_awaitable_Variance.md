# awaitable.Concurrency_awaitable_Variance

> Summary: awaitable.Concurrency_awaitable_Variance
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Concurrency`

## Declaration
```verse
(/Verse.org/Concurrency/awaitable:)Concurrency_awaitable_Variance<private>():tuple(payload) = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Notes
- Cannot be called from user code because of `<private>`.
