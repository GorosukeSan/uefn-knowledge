# Marketplace（モジュール直下の関数・値）

> 要約: Verse のモジュール `Marketplace`。直下の関数は 10 個（`BuyOffer`・`ConsumeEntitlement`・`GetEntitlementsChangedEvent`・`GetPriceVBucks`・`GetPurchasedEntitlements`・`GrantEntitlement`・`MakePriceVBucks`・`RestrictDirectPromptsToPurchase`など）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Marketplace`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 関数
| 関数 | digest の説明 |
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
