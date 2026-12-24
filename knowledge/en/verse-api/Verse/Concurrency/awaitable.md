# Concurrency.awaitable

> Summary: Concurrency.awaitable
> Applies to: UEFN v44.10 | Module: `/Verse.org/Concurrency`

## Declaration
```verse
awaitable<public>() := awaitable(void)
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Await spawn{Sleep(0.1)} as awaitable()` → `done`

## Example
```verse
using { /Verse.org/Concurrency }
using { /Verse.org/Simulation }

# A payload-less awaitable is used only to wait for completion or Signal
WaitUntilDone(Source:awaitable())<suspends>:void =
    Source.Await()
    Print("done")
```
