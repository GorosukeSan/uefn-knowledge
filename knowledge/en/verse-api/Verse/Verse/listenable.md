# Verse.listenable

> Summary: A parameterless interface combining `awaitable` and `subscribable`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Verse`

## Declaration
```verse
# A parameterless interface combining `awaitable` and `subscribable`.
listenable<public>() := listenable(tuple())
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Not reproduced (`awaited count=1` on retake): `Subscribe and Await event(){} as listenable() → Signal()` → `awaited subscribedCount=0` (differs from the expected `awaited subscribedCount=1`)

## Example
```verse
using { /Verse.org/Concurrency }
WaitOnce(L:listenable())<suspends>:void =
    L.Await()
```
