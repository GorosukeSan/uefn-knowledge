# signalable.Signal

> Summary: Concurrently resumes the tasks waiting for this event in `awaitable.Await` and synchronously invokes any callbacks added to this event by `subscribable.Subscribe`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
# Concurrently resumes the tasks waiting for this event in `awaitable.Await` and synchronously invokes any callbacks added to this event by `subscribable.Subscribe`.
Signal<native_callable><public>(Val:payload):void
```

## Properties (from the declaration)
- Called from native code (many of these are meant to be overridden, for example event receivers)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Signal(3) as signalable(int) (do both Await and Subscribe receive it)` → `await=3 subscribed count=0 sum=0` (different from the expected `await=3 subscribed count=1 sum=3`)
- v44.00: `Signal(3) from a place that is not cancelled on an event with both a spawned Await and a Subscribe → read immediately / read after 1 frame` → `sameTick count=1 | nextTick count=1 sum=3003` — the Await side adds 1000 times to Sum
- v44.00: `The same race as the earlier test (the Await branch wins / the branch that called Signal is cancelled) → read right after the race and 0.2 seconds later` → `afterRace count=0 | later count=1 sum=3 raceResult=3`
- v44.00: `When the Signal branch of a race wins (finishes before the Await branch)` → `count=1 sum=3`
- v44.00: `Wait on event(int) with 2 Awaits and 1 Subscribe, and count Signals, subscription Cancel and receptions through proxy_listenable` → `log=a1,b1,sub1,sub2 proxy=sub1,sub2,sub3`

## Notes
- v44.10: When you Signal an event that has both Subscribe and Await from inside a branch of `race` and the Await branch wins, whether the Subscribe function has been called when the race returns depends on the VM. In sessions that do not use the Verse VM it has not been called yet (it is called once a little later). In sessions that use the Verse VM it has been called. When you Signal from a place that is not cancelled, it is called immediately afterward on both.

## Example
```verse
using { /Verse.org/Simulation }

Fire(Source:signalable(int)):void =
    # Await 中のタスクと Subscribe 済みの関数に値 5 を渡す
    Source.Signal(5)
```
