# execution_listenable.Await

> Summary: Suspends the current task until resumed by a matching call to `signalable.Signal`. Returns the event `payload`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Suspends the current task until resumed by a matching call to `signalable.Signal`. Returns the event `payload`.
Await<native><override>()<suspends>:float
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Return value of TickEvents.PrePhysics.Await() in OnSimulate` → `awaitDelta=0.033396`
