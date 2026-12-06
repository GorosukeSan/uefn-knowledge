# Marketplace.BuyOffer

> Summary: Displays the Epic purchase UI to the player to purchase the `Offer`. Returns true if an offer was purchased.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Marketplace`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Displays the Epic purchase UI to the player to purchase the `Offer`.
# Returns true if an offer was purchased.
BuyOffer<native><public>(Player:player, Offer:offer)<suspends>:logic
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
