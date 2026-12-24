# execution_listenable.Await

> Summary: Suspends the current task until resumed by a matching call to `signalable.Signal`. Returns the event `payload`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Suspends the current task until resumed by a matching call to `signalable.Signal`. Returns the event `payload`.
Await<native><override>()<suspends>:float
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- Overriding base functions

## Behavior in the editor
- v44.00: `Return value of TickEvents.PrePhysics.Await() in OnSimulate` → `awaitDelta=0.033396`

## Specification
- Can be used to wait exactly 1 frame (instead of `Sleep(0.0)`). The return value is DeltaTime as is (UEFN, in the editor: `awaitDelta=0.033396`).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

await_example := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        # Wait until after the next physics update and receive the seconds elapsed since the previous frame
        DeltaTime := TickEvents.PostPhysics.Await()
        Print("dt: {DeltaTime}")
```
