# roly_poly.HealedEvent

> Summary: Signaled when healing is applied to the Roly Poly.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Signaled when healing is applied to the Roly Poly.
HealedEvent<override>():listenable(healing_result) = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
