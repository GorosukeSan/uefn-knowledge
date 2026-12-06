# basic_quest.CanActivate

> Summary: Succeeds if this quest may be activated: this quest's own errors concatenated with the inner `Objective`'s `CanActivate` errors.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Progression`

## Declaration
```verse
# Succeeds if this quest may be activated: this quest's own errors concatenated with the inner `Objective`'s `CanActivate` errors.
CanActivate<override><native><native_callable>()<reads>:result(void, [](/Verse.org:)Progression.objective_error)
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Overriding base functions
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `CanActivate before and after Activate` → `before=ok afterActivate=ok`
