# event.Await

> Summary: Suspends the current task until another task calls `Signal`. If called during another invocation of `Signal`, the the task will still suspend and resume during the next call to `Signal`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/Verse`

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
- Verified (v44.00, in the editor; records on both the Await side and the Subscribe side, and nothing arrives after canceling the subscription): `Wait on event(int) with 2 Awaits and 1 Subscribe, and count Signals, subscription Cancel and receptions through proxy_listenable` → `log=a1,b1,sub1,sub2 proxy=sub1,sub2,sub3`

## Example
```verse
WaitTwice(E:event(int))<suspends>:int =
    A := E.Await()
    B := E.Await()
    A + B
```
