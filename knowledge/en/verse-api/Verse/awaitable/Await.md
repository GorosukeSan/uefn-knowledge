# awaitable.Await

> Summary: Suspends the current task until resumed by a matching call to `signalable.Signal`. Returns the event `payload`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Concurrency`

## Declaration
```verse
# Suspends the current task until resumed by a matching call to `signalable.Signal`. Returns the event `payload`.
Await<public>()<suspends>:payload
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Await an event as awaitable(int)` → `eventViaAwaitable=11`
- Partially verified (v44.00, in the editor): `Await a spawned task (42 after 0.1 seconds) with awaitable(int) → Await again after it finishes` → `first=42 againAfterDone=42`
