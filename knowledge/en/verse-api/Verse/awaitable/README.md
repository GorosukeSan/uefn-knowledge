# awaitable

> Summary: A parametric interface implemented by events with a `payload` that can be waited on. Matched with `signalable.`
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Concurrency`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# A parametric interface implemented by events with a `payload` that can be waited on. Matched with `signalable.`
awaitable<public>(payload:type) := interface:
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Concurrency_awaitable_Variance](Concurrency_awaitable_Variance.md) |  |
| [Await](Await.md) | Suspends the current task until resumed by a matching call to `signalable.Signal`. Returns the event `payload`. |
