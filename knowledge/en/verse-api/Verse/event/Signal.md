# event.Signal

> Summary: Concurrently resumes the tasks that were suspended by `Await` calls before this call to `Signal`.  Tasks are resumed in the order they were suspended. Each task will perform as much work as it can until it encounters a blocking call, whereupon it will transfer control to the next suspended task.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Concurrently resumes the tasks that were suspended by `Await` calls before this call to `Signal`.
# 
# Tasks are resumed in the order they were suspended. Each task will perform as much work as it can until it encounters a blocking call, whereupon it will transfer control to the next suspended task.
Signal<native><override>(Val:t):void
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Signal(7) while there is an Await and a Subscribe on a spawned event(int)` → `awaited=7 subscribed=1`
- Verified (v44.00, in the editor; records on both the Await side and the Subscribe side, and nothing arrives after canceling the subscription): `Wait on event(int) with 2 Awaits and 1 Subscribe, and count Signals, subscription Cancel and receptions through proxy_listenable` → `log=a1,b1,sub1,sub2 proxy=sub1,sub2,sub3`

## Example
```verse
Finish(Notify:event()):void = Notify.Signal()
Fire(S:signalable(int)):void = S.Signal(1)
```
