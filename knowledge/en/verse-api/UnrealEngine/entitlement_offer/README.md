# entitlement_offer
> Summary: A product that puts a price on one [entitlement](../entitlement/README.md) so that players can buy it. Pass it to `BuyOffer` or a storefront.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Marketplace`

## When to use it
Derive a class, put the type of the entitlement into `EntitlementType` and the price into `Price`. The name and icon appear on the purchase screen, so use the same ones as the entitlement.

## How to use it
This puts a price of 100 V-Bucks on the potion defined on the [entitlement](../entitlement/README.md) page.

```verse
# fragment: replace PotionIcon with the name of a texture in your project
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

# PotionName and the other texts are the ones from the entitlement file
potion_offer<public> := class<concrete>(entitlement_offer):
    var Name<override>:message = PotionName
    var Description<override>:message = PotionDescription
    var ShortDescription<override>:message = PotionShortDescription
    var Icon<override>:texture = PotionIcon
    EntitlementType<override>:concrete_subtype(entitlement) = potion_entitlement
    Price<override>:price_dimension = MakePriceVBucks(100.0)
```

Pass a value, as in `BuyOffer(Player, potion_offer{})`, to open the purchase screen ([Marketplace](../Marketplace/README.md)).

## Behavior and notes
When you copy an offer to make a new product, `EntitlementType` is easily forgotten. The old type still compiles, and buyers receive the wrong product.

To sell several products together at one price, use [bundle_offer](../bundle_offer/README.md).

## Declaration
```verse
# An `entitlement_offer` allows an individual `entitlement` to be purchased.
entitlement_offer<native><public> := class<castable>(offer):
    @available {MinUploadedAtFNVersion := 3800}
    @editable
    EntitlementType<native><public>:concrete_subtype(entitlement)
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `EntitlementType` | `concrete_subtype(entitlement)` | Type of the entitlement the buyer receives. |

## Related
- [offer (age and region limits)](../offer/README.md)
- [Marketplace](../Marketplace/README.md)
