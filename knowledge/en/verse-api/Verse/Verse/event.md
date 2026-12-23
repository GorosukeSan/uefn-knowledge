# Verse.event

> Summary: A *recurring*, successively signaled event allowing a simple mechanism to coordinate between concurrent tasks.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# A *recurring*, successively signaled event allowing a simple mechanism to coordinate between concurrent tasks.
event<public>() := event(tuple())
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to event(){} → Signal twice → Cancel → Signal` → `count=2`

## UEFN, in the editor (VerseVM, v44.00)
- Doing `Signal` 6 times with subscriptions A, B and C, the order changed each time (`ACB`, `ABC`, `BCA`, `BCA`, `BAC`, `BAC`). The callback order is not fixed in UEFN either.

## Example
```verse
using { /Verse.org/Concurrency }
Notifier := class:
    Done:event() = event(){}
    Wait()<suspends>:void =
        Done.Await()
```
