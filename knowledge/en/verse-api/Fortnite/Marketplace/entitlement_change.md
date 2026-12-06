# Marketplace.entitlement_change

> Summary: DEPRECATED - Use `entitlement_change` from the /UnrealEngine.com/Marketplace module instead.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Marketplace`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
@deprecated {Message := "Use `entitlement_change` from the /UnrealEngine.com/Marketplace module instead."}
# DEPRECATED - Use `entitlement_change` from the /UnrealEngine.com/Marketplace module instead.
(/Fortnite.com/Marketplace:)entitlement_change<public>(t:type) := (/UnrealEngine.com/Marketplace:)entitlement_change(t)
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)
- `@deprecated {Message := "Use `entitlement_change` from the /UnrealEngine.com/Marketplace module instead."}`: deprecated

## Notes
- Deprecated: use the one with the same name in the `/UnrealEngine.com/Marketplace` module.
