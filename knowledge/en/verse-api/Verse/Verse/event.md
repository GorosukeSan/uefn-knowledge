# Verse.event

> Summary: A *recurring*, successively signaled event allowing a simple mechanism to coordinate between concurrent tasks.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# A *recurring*, successively signaled event allowing a simple mechanism to coordinate between concurrent tasks.
event<public>() := event(tuple())
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to event(){} → Signal twice → Cancel → Signal` → `count=2`
