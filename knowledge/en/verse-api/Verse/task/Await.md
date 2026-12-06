# task.Await

> Summary: task.Await
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Concurrency`

## Declaration
```verse
Await<native><override>()<suspends>:t
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Await a spawn that returns 7 after 0.2 seconds → Await again` → `await=7 awaitAgain=7`
- Partially verified (v44.00, in the editor): `After cutting off an Await at 0.1 seconds with race, Await that task again` → `raceLost=timeout stillDone=3`
