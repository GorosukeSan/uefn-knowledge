# awaitable.Await

> Summary: Suspends the current task until resumed by a matching call to `signalable.Signal`. Returns the event `payload`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Concurrency`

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
- Partially verified (v44.00, in the editor): `Wait on event(int) with 2 Awaits and 1 Subscribe, and count Signals, subscription Cancel and receptions through proxy_listenable` → `log=a1,b1,sub1,sub2 proxy=sub1,sub2,sub3`

## Example
```verse
using { /Verse.org/Concurrency }
using { /Verse.org/Simulation }

WaitForScore(Source:awaitable(int))<suspends>:void =
    # 次の Signal（または task の完了）まで待って値を受け取る
    Score := Source.Await()
    Print("score: {Score}")
```
