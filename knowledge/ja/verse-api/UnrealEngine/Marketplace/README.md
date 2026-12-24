# Marketplace（モジュール直下の関数・値）

> 要約: Verse のモジュール `Marketplace`。直下の関数は 10 個（`BuyOffer`・`ConsumeEntitlement`・`GetEntitlementsChangedEvent`・`GetPriceVBucks`・`GetPurchasedEntitlements`・`GrantEntitlement`・`MakePriceVBucks`・`RestrictDirectPromptsToPurchase`など）。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Marketplace`

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [RestrictPaidRandomItems](RestrictPaidRandomItems.md) | そのプレイヤーに有料のランダムアイテムを出してはいけない（地域・年齢の規制）なら成功。 |
| [RestrictDirectPromptsToPurchase](RestrictDirectPromptsToPurchase.md) | そのプレイヤーに購入を直接うながす表示をしてはいけない（地域・年齢の規制）なら成功。 |
| [BuyOffer](BuyOffer.md) | `Player` に Epic の購入 UI を表示して `Offer` を購入させる。オファーが購入されたかを `logic` で返す。待機する（`<suspends>`）。 |
| [GrantEntitlement](GrantEntitlement.md) | `Player` に `entitlement` を直接付与する。EntitlementDisclosures による制限はかけず、MaxCount の条件に合う限り常に付与される。待機する（`<suspends>`）。 |
| [GetPurchasedEntitlements](GetPurchasedEntitlements.md) | プレイヤーが持っている、指定した型の entitlement と数の配列を返す。 |
| [GetEntitlementsChangedEvent](GetEntitlementsChangedEvent.md) | そのプレイヤーの entitlement が変わったときのイベント。 |
| [ConsumeEntitlement](ConsumeEntitlement.md) | 消費可能な `entitlement` を消費する。消費不可の場合や、`Player` が要求された `Count` 分を所有していない場合は失敗する。待機する（`<suspends>`）。 |
| [ShowOffersDialog](ShowOffersDialog.md) | 指定した `Offers` を含む、Epic 提供のストアフロントを表示する。待機する（`<suspends>`）。 |
| [MakePriceVBucks](MakePriceVBucks.md) |  |
| [GetPriceVBucks](GetPriceVBucks.md) |  |
