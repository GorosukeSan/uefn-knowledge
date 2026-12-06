# event.Await

> Summary: Suspends the current task until another task calls `Signal`. If called during another invocation of `Signal`, the the task will still suspend and resume during the next call to `Signal`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Suspends the current task until another task calls `Signal`.
# If called during another invocation of `Signal`, the the task will still suspend and resume during the next call to `Signal`.
Await<native><override>()<suspends>:t
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Signal(1) before Await starts and Signal(2) after it starts` → `beforeWait=7 after=2`
