# offer
> Summary: The base type of everything on sale. It holds the price (`Price`) and lets each product limit the age and region of buyers.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Marketplace`

## When to use it
You cannot create this type directly. Derive a product from [entitlement_offer](../entitlement_offer/README.md) for one entitlement, or from [bundle_offer](../bundle_offer/README.md) for a bundle.

You write the name `offer` for a function that takes either kind, or for a list of products, `[]offer`.

## How to use it
### Deciding who can buy by age and region
Override `GetMinPurchaseAge` to return the lowest age for buying in a region. The product is not sold in regions where the function fails.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

# Derive your products from this class to apply the same rule to all of them
age_limited_offer<public> := class<abstract>(entitlement_offer):

    GetMinPurchaseAge<override>(CountryCode:string, SubdivisionCode:string, PlatformFamily:string)<computes><decides>:int =
        # Fail in countries where it is not sold
        CountryCode <> "BE"
        if (CountryCode = "JP"):
            18
        else:
            0
```

The last `0` matters. If you write only the line for Japan, the function fails everywhere else and the product is **sold only in Japan**. Without an override it returns 0 for every region (v44.00).

`SubdivisionCode` is the code of a state or prefecture, and arrives as an empty string where it is unknown. If the age you return is higher than the highest age available in the region, the product is not offered.

### Showing the price on screen
`Price` has the type `price_dimension`. To read it as a number, cast it with `price_vbucks[Item.Price]` and pass it to `GetPriceVBucks` ([price_vbucks](../price_vbucks/README.md)). A second number kept for display goes out of sync when the price changes.

## Declaration
```verse
# Offers are used to sell entitlements to players. See `entitlement_offer` and `bundle_offer` classes for more information.
offer<native><public> := class<abstract><castable><internal>(has_icon, has_description):
    @editable
    Price<native><public>:price_dimension

    # Override this method to restrict availability of an offer in certain regions and minimum ages.
    #
    # Parameters:
    #     CountryCode: ISO-3166-1 A-2 code for the country, dependent territories, or special
    #                  area of geographical interest
    #     SubdivisionCode: ISO-3166-2 code (excluding Country Code portion) for the subdivision
    #                  within a country, dependent territory, or special area of geographical interest.
    #                  If subdivision information is unavailable for players in a region SubdivisionCode
    #                  will be an empty string.
    #     PlatformFamily: Android, iOS, macOS, Nintendo, PlayStation, Windows, Xbox, Luna, GeForceNow
    #
    # Returns:
    #     Fails if sale of this offer should not be allowed in this (CountryCode, SubdivisionCode)
    #     Minimum age of purchase in this (CountryCode, SubdivisionCode).
    #     If minimum age is higher than the highest available age by region the offer will not be made
    GetMinPurchaseAge<native_callable><public>(CountryCode:string, SubdivisionCode:string, PlatformFamily:string)<computes><decides>:int = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Price` | `price_dimension` | The price, made with `MakePriceVBucks`. |

## Functions
| Function | Description |
| --- | --- |
| `GetMinPurchaseAge` | Returns the lowest age for buying in a region. Failing means not selling there. Made to be overridden. |

## Related
- [Selling inside your island](../../../uefn/04_Gameplay_Platform/EntitlementsAndOffers.md)
