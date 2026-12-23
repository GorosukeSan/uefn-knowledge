# proxy_listenable.Await

> Summary: Await the signal of the underlying listenable.Identical in behavior to awaiting the underlying listenable directly if it were accessible.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
# Await the signal of the underlying listenable.Identical in behavior to awaiting the underlying listenable directly if it were accessible.
Await<override>()<suspends>:payload = external {}
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- Overriding base functions

## Behavior in the editor
- v44.00: `Signal(8) on the original event while awaiting a proxy` → `await=8`

## Example
```verse
using { /Verse.org/Simulation }

WaitOnce(Source:proxy_listenable(int))<suspends>:int =
    Source.Await()
```
