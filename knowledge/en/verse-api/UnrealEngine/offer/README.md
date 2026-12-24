# offer

> Summary: Offers are used to sell entitlements to players. See `entitlement_offer` and `bundle_offer` classes for more information.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Marketplace`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Price` `@editable` | `Price<native><public>:price_dimension` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetMinPurchaseAge](GetMinPurchaseAge.md) | Override this method to restrict availability of an offer in certain regions and minimum ages.  Parameters: CountryCode: |

## Notes
- Cannot be created directly from user code because of `<internal>`. It can be written as the type of a parameter or variable.
- To read the amount in `Price`, cast it with `price_vbucks[Item.Price]` and pass it to [GetPriceVBucks](../Marketplace/GetPriceVBucks.md) (v44.10).

## Related
- [price_vbucks](../price_vbucks/README.md)
