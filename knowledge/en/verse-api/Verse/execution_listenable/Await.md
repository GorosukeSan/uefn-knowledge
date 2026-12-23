# execution_listenable.Await

> Summary: Suspends the current task until resumed by a matching call to `signalable.Signal`. Returns the event `payload`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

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

## Specification
- Can be used to wait exactly 1 frame (instead of `Sleep(0.0)`). The return value is DeltaTime as is (UEFN, in the editor: `awaitDelta=0.033396`).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

await_example := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        # 次の物理更新の後まで待ち、前フレームからの経過秒を受け取る
        DeltaTime := TickEvents.PostPhysics.Await()
        Print("dt: {DeltaTime}")
```
