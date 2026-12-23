# offer.GetMinPurchaseAge

> Summary: Override this method to restrict availability of an offer in certain regions and minimum ages.  Parameters: CountryCode: ISO-3166-1 A-2 code for the country, dependent territories, or special area of geographical interest SubdivisionCode: ISO-3166-2 code (excluding Country Code portion) for the subdivision within a country, dependent territory, or special area of geographical interest. If subdivision information is unavailable for players in a region SubdivisionCode will be an empty string. PlatformFamily: Android, iOS, macOS, Nintendo, PlayStation, Windows, Xbox, Luna, GeForceNow  Returns: Fails if sale of this offer should not be allowed in this (CountryCode, SubdivisionCode) Minimum age of purchase in this (CountryCode, SubdivisionCode). If minimum age is higher than the highest available age by region the offer will not be made
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Marketplace`

## Declaration
```verse
# Override this method to restrict availability of an offer in certain regions and minimum ages.
# 
# Parameters:
# CountryCode: ISO-3166-1 A-2 code for the country, dependent territories, or special
# area of geographical interest
# SubdivisionCode: ISO-3166-2 code (excluding Country Code portion) for the subdivision
# within a country, dependent territory, or special area of geographical interest.
# If subdivision information is unavailable for players in a region SubdivisionCode
# will be an empty string.
# PlatformFamily: Android, iOS, macOS, Nintendo, PlayStation, Windows, Xbox, Luna, GeForceNow
# 
# Returns:
# Fails if sale of this offer should not be allowed in this (CountryCode, SubdivisionCode)
# Minimum age of purchase in this (CountryCode, SubdivisionCode).
# If minimum age is higher than the highest available age by region the offer will not be made
GetMinPurchaseAge<native_callable><public>(CountryCode:string, SubdivisionCode:string, PlatformFamily:string)<computes><decides>:int = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetMinPurchaseAge on an offer without override and an offer with an override that returns 18 only for JP` → `base JP=0 US-CA=0 empty=0 | override JP=18 US-CA=fail empty=fail`

## Notes
- If the minimum age is higher than the regional maximum age, the offer is not provided.

## Example
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

MinAge(Item:offer)<computes>:?int =
    # 地域とプラットフォームごとの最小購入年齢
    if (Age := Item.GetMinPurchaseAge[ "JP", "", "PC"]):
        option{Age}
    else:
        false
```
