# Marketplace.ShowOffersDialog

> Summary: DEPRECATED - Use `ShowOffersDialog` from the /UnrealEngine.com/Marketplace module instead.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Marketplace`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
@deprecated {Message := "Use `ShowOffersDialog` from the /UnrealEngine.com/Marketplace module instead."}
# DEPRECATED - Use `ShowOffersDialog` from the /UnrealEngine.com/Marketplace module instead.
(/Fortnite.com/Marketplace:)ShowOffersDialog<public>(Player:player, Offers:[](/Fortnite.com/Marketplace:)offer, ?Title:message = external {})<suspends>:void = external {}
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)
- `@deprecated {Message := "Use `ShowOffersDialog` from the /UnrealEngine.com/Marketplace module instead."}`: deprecated

## Notes
- Deprecated: use the one with the same name in the `/UnrealEngine.com/Marketplace` module.
