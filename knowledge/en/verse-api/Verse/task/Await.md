# task.Await

> Summary: task.Await
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Concurrency`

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

## Notes
- Cancellation (`Cancel`) cannot be called from user code ([README](README.md)). To cut off the side doing `Await`, use `race`; the task value does not change even after the `Await` that lost in `race` (UEFN, in the editor).

## Example
```verse
using { /Verse.org/Concurrency }
Quick(T:task(int))<suspends>:int = T.Await()
```
