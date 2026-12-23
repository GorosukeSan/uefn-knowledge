# Marketplace.BuyOffer

> Summary: Displays the Epic purchase UI to the player to purchase the `Offer`. Returns true if an offer was purchased.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Marketplace`

## Declaration
```verse
# Displays the Epic purchase UI to the player to purchase the `Offer`.
# Returns true if an offer was purchased.
BuyOffer<native><public>(Player:player, Offer:offer)<suspends>:logic
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)

## Example
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

Sell(Player:player, Item:offer)<suspends>:void =
    # 購入画面を出し、買われたかを待つ
    Bought := BuyOffer(Player, Item)
    if (Bought?):
        Print("purchased")
    else:
        Print("not purchased")
```
