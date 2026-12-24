# bundle_offer

> Summary: A product that sells several products together at one price, such as "3 potions and an extra stage".
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Marketplace`

## When to use it
To sell a single entitlement, use [entitlement_offer](../entitlement_offer/README.md). Derive from this type to sell three of the same product at a lower price, or to combine different products.

`Offers` takes pairs of an **offer value and a count**, not types of entitlements. Define the single products with `entitlement_offer` first.

## How to use it
This pack holds three potions and costs less than buying them one by one.

```verse
# fragment: replace PotionIcon with the name of a texture in your project
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

PotionPackName<localizes><public>:message = "3 Potions"
PotionPackDescription<localizes><public>:message = "Three healing potions at a lower price"

# potion_offer is the product defined on the entitlement_offer page
potion_pack_offer<public> := class<concrete>(bundle_offer):
    var Name<override>:message = PotionPackName
    var Description<override>:message = PotionPackDescription
    var ShortDescription<override>:message = PotionPackName
    var Icon<override>:texture = PotionIcon
    Price<override>:price_dimension = MakePriceVBucks(250.0)
    Offers<override>:[]tuple(offer, int) = array{(potion_offer{}, 3)}
```

You write the price of the pack yourself in `Price`. It does not follow the prices of the products inside, so whenever you change one, check that the pack is still the cheaper choice.

You sell it like a single product, with `BuyOffer(Player, potion_pack_offer{})`.

## Behavior and notes
The official documentation has these rules for the content of a bundle.

- The count of a product cannot exceed the `MaxCount` of its entitlement. That means one for a non-consumable product.
- A bundle can contain other bundles, up to 5 levels deep.
- All levels together must hold at least 1 and at most 100 kinds of entitlement.

## Declaration
```verse
# A `bundle_offer` allows you to bundle multiple other `offer`s into a single purchasable `offer`.
bundle_offer<native><public> := class<castable>(offer):
    Offers<native><public>:[]tuple(offer, int) = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Offers` | `[]tuple(offer, int)` | The products inside and their counts. |

## Related
- [entitlement_offer (selling one entitlement)](../entitlement_offer/README.md)
- [offer (age and region limits)](../offer/README.md)
- [Selling inside your island](../../../uefn/04_Gameplay_Platform/EntitlementsAndOffers.md)
