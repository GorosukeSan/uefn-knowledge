# signalable.Signal

> Summary: Concurrently resumes the tasks waiting for this event in `awaitable.Await` and synchronously invokes any callbacks added to this event by `subscribable.Subscribe`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Concurrently resumes the tasks waiting for this event in `awaitable.Await` and synchronously invokes any callbacks added to this event by `subscribable.Subscribe`.
Signal<native_callable><public>(Val:payload):void
```

## Properties (from the declaration)
- Called from native code (many of these are meant to be overridden, for example event receivers)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Signal(3) as signalable(int) (do both Await and Subscribe receive it)` → `await=3 subscribed count=0 sum=0` (different from the expected `await=3 subscribed count=1 sum=3`)
- Partially verified (v44.00, in the editor): `Signal(3) from a place that is not cancelled on an event with both a spawned Await and a Subscribe → read immediately / read after 1 frame` → `sameTick count=1 | nextTick count=1 sum=3003` — the Await side adds 1000 times to Sum
- Partially verified (v44.00, in the editor): `The same race as the earlier test (the Await branch wins / the branch that called Signal is cancelled) → read right after the race and 0.2 seconds later` → `afterRace count=0 | later count=1 sum=3 raceResult=3`
- Partially verified (v44.00, in the editor): `When the Signal branch of a race wins (finishes before the Await branch)` → `count=1 sum=3`
- Partially verified (v44.00, in the editor): `Wait on event(int) with 2 Awaits and 1 Subscribe, and count Signals, subscription Cancel and receptions through proxy_listenable` → `log=a1,b1,sub1,sub2 proxy=sub1,sub2,sub3`

## Notes
- v44.00: When you Signal an event that has both Subscribe and Await from inside a branch of `race`, and that branch is cancelled (because the Await branch won), the Subscribe function has not yet been called when the race returns (it is called once a little later). With v43.12, it had been called by the time it returned. When you Signal from a place that is not cancelled, it is called immediately afterward (Partially verified (v44.00, in the editor)).

## Example
```verse
using { /Verse.org/Simulation }

Fire(Source:signalable(int)):void =
    # Await 中のタスクと Subscribe 済みの関数に値 5 を渡す
    Source.Signal(5)
```
