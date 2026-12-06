# Marketplace (module-level functions and values)

> Summary: Marketplace (module-level functions and values)
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Marketplace`
> Not observed in the editor; based on the declaration and its description in the digest.

## Functions
| Function | Description (digest) |
| --- | --- |
| [RestrictPaidRandomItems](RestrictPaidRandomItems.md) | Informs if usage of paid random items is restricted for `Player` due to platform, territory, age, or user configuration |
| [RestrictDirectPromptsToPurchase](RestrictDirectPromptsToPurchase.md) | Informs if usage of direct prompts to purchase is restricted for `Player`. |
| [BuyOffer](BuyOffer.md) | Displays the Epic purchase UI to the player to purchase the `Offer`. Returns true if an offer was purchased. |
| [GrantEntitlement](GrantEntitlement.md) | Grant an entitlement directly to `Player`. This function does not gate granting entitlements based on EntitlementDisclos |
| [GetPurchasedEntitlements](GetPurchasedEntitlements.md) | Get all available `entitlement`s for `Player`, along with the number of those `entitlement`s. This includes finding `ent |
| [GetEntitlementsChangedEvent](GetEntitlementsChangedEvent.md) | Used to listen for entitlement change events during a game session. Runtime error if `entitlement` is used directly. |
| [ConsumeEntitlement](ConsumeEntitlement.md) | Consumes a consumable `entitlement`. Fails if: * The `entitlement` is not consumable. * The `Player` does not own reques |
| [ShowOffersDialog](ShowOffersDialog.md) | Shows the Epic provided store front contain the specified `Offers`. |
| [MakePriceVBucks](MakePriceVBucks.md) |  |
| [GetPriceVBucks](GetPriceVBucks.md) |  |
