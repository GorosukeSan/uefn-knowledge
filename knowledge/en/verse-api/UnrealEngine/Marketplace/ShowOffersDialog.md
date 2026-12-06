# Marketplace.ShowOffersDialog

> Summary: Shows the Epic provided store front contain the specified `Offers`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Marketplace`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Shows the Epic provided store front contain the specified `Offers`.
ShowOffersDialog<native><public>(Player:player, Offers:[]offer, ?Title:message = external {})<suspends>:void
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
