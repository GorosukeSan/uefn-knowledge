# Marketplace.ShowOffersDialog

> Summary: Shows the Epic provided store front contain the specified `Offers`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Marketplace`

## Declaration
```verse
# Shows the Epic provided store front contain the specified `Offers`.
ShowOffersDialog<native><public>(Player:player, Offers:[]offer, ?Title:message = external {})<suspends>:void
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)

## Example
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

Open(Player:player, Offers:[]offer)<suspends>:void =
    ShowOffersDialog(Player, Offers)
```
