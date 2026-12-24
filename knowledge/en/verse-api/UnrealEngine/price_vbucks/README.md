# price_vbucks

> Summary: A price in V-Bucks. It goes into the `Price` of an `offer`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Marketplace`

## When to use it
Use it to put a price on something sold in your island (an [offer](../offer/README.md)). Make one with [MakePriceVBucks](../Marketplace/MakePriceVBucks.md) and read the amount as a number with [GetPriceVBucks](../Marketplace/GetPriceVBucks.md). You cannot construct it directly, as in `price_vbucks{}`.

There are no functions to add or compare prices. Turn them into numbers first to work out a total or a discount.

## How to use it
When defining a product, pass something like `MakePriceVBucks(500.0)` to `Price` in your subclass of `offer`.

Reading the price back takes one more step. The type of `offer.Price` is the parent `price_dimension`, so cast it with `price_vbucks[Item.Price]` first.

```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

# Shows the price of a product in V-Bucks
ShowPrice(Item:offer):void =
    if (Price := price_vbucks[Item.Price]):
        Print("{GetPriceVBucks(Price)} V-Bucks")
```
(type-checked, v44.10)

On v44.10, offers priced at 100 and 1234 both returned the configured amount when read this way.

## Behavior and notes
`MakePriceVBucks` keeps values such as -1 or 1.5 as they are (v44.00). Mistakes do not show up when the price is made, so it is safer to write amounts as constants.

`/Fortnite.com/Marketplace` has a type and functions of the same names, but they are deprecated aliases. Use `/UnrealEngine.com/Marketplace` in new code.

## Declaration
```verse
price_vbucks<native><public> := class<final><computes><internal>(price_dimension):
```

## Related
- [Selling in your island](../../../uefn/04_Gameplay_Platform/EntitlementsAndOffers.md)
- [BuyOffer](../Marketplace/BuyOffer.md)
