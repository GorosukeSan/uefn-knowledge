# Concurrency.awaitable

> Summary: Concurrency.awaitable
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Concurrency`

## Declaration
```verse
awaitable<public>() := awaitable(void)
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Await spawn{Sleep(0.1)} as awaitable()` → `done`

## Example
```verse
using { /Verse.org/Concurrency }
using { /Verse.org/Simulation }

# payload のない awaitable は完了や Signal を待つだけに使う
WaitUntilDone(Source:awaitable())<suspends>:void =
    Source.Await()
    Print("done")
```
