# price_vbucks

> Summary: A price in V-Bucks. It goes into the `Price` of an `offer`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Marketplace`

## When to use it
Use it to put a price on something sold in your island (an [offer](../offer/README.md)). Make one with [MakePriceVBucks](../Marketplace/README.md) and read the amount as a number with [GetPriceVBucks](../Marketplace/README.md). You cannot construct it directly, as in `price_vbucks{}`.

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
The official documentation limits prices to 50 to 5,000 V-Bucks in steps of 50. The same goes for the price of a [bundle_offer](../bundle_offer/README.md).

`MakePriceVBucks` keeps values such as -1 or 1.5 as they are (v44.00). An amount that breaks the rules does not show up when the price is made, so it is safer to write amounts as constants than to calculate them.

`/Fortnite.com/Marketplace` has a type and functions of the same names, but they are deprecated aliases. Use `/UnrealEngine.com/Marketplace` in new code.

## Declaration
```verse
price_vbucks<native><public> := class<final><computes><internal>(price_dimension):
```

## Related
- [Selling in your island](../../../uefn/04_Gameplay_Platform/EntitlementsAndOffers.md)
- [BuyOffer](../Marketplace/README.md)
