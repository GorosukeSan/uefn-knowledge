# offer

> Summary: Offers are used to sell entitlements to players. See `entitlement_offer` and `bundle_offer` classes for more information.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Marketplace`

## Declaration
```verse
# Offers are used to sell entitlements to players. See `entitlement_offer` and `bundle_offer` classes for more information.
offer<native><public> := class<abstract><castable><internal>(has_icon, has_description):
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
- Cannot be used directly from user code because of `<internal>`.
