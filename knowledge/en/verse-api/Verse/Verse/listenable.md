# Verse.listenable

> Summary: A parameterless interface combining `awaitable` and `subscribable`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# A parameterless interface combining `awaitable` and `subscribable`.
listenable<public>() := listenable(tuple())
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe and Await event(){} as listenable() → Signal()` → `awaited subscribedCount=0` (different from the expected `awaited subscribedCount=1`)
