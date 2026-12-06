# healable.HealedEvent

> Summary: Signaled when healing is applied to the `healable` object.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Signaled when healing is applied to the `healable` object.
HealedEvent<public>():listenable(healing_result)
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Set health to 50 and Heal(10) → HealedEvent` → `healedEvents=1`
