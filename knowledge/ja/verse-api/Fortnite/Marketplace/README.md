# Marketplace（モジュール直下の関数・値）

> 要約: `Marketplace` モジュール。`price_vbucks` と `MakePriceVBucks` を持つが、どちらも非推奨。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Marketplace`

## 値
| 名前 | 宣言 | digest の説明 |
| --- | --- | --- |
| `price_vbucks` | `(/Fortnite.com/Marketplace:)price_vbucks<public> := (/UnrealEngine.com/Marketplace:)price_vbucks` | 非推奨。代わりに/UnrealEngine.com/Marketplaceモジュールの`price_vbucks`を使う。 |
| `MakePriceVBucks` | `(/Fortnite.com/Marketplace:)MakePriceVBucks<public>:type {_(:float)<converges>:(/Fortnite.com/Marketplace:)price_vbucks} = external {}` | 非推奨。代わりに/UnrealEngine.com/Marketplaceモジュールの`MakePriceVBucks`を使う。 |
| `offer_interactable_component` | `(/Fortnite.com/Marketplace:)offer_interactable_component<public> := (/UnrealEngine.com/Marketplace:)offer_interactable_component` | 非推奨。代わりに/UnrealEngine.com/Marketplaceモジュールの`offer_interactable_component`を使う。 |
| `price_dimension` | `(/Fortnite.com/Marketplace:)price_dimension<public> := (/UnrealEngine.com/Marketplace:)price_dimension` | 非推奨。代わりに/UnrealEngine.com/Marketplaceモジュールの`price_dimension`を使う。 |
| `entitlement` | `(/Fortnite.com/Marketplace:)entitlement<public> := (/UnrealEngine.com/Marketplace:)entitlement` | 非推奨。代わりに/UnrealEngine.com/Marketplaceモジュールの`entitlement`を使う。 |
| `offer` | `(/Fortnite.com/Marketplace:)offer<public> := (/UnrealEngine.com/Marketplace:)offer` | 非推奨。代わりに/UnrealEngine.com/Marketplaceモジュールの`offer`を使う。 |
| `entitlement_offer` | `(/Fortnite.com/Marketplace:)entitlement_offer<public> := (/UnrealEngine.com/Marketplace:)entitlement_offer` | 非推奨。代わりに/UnrealEngine.com/Marketplaceモジュールの`entitlement_offer`を使う。 |
| `bundle_offer` | `(/Fortnite.com/Marketplace:)bundle_offer<public> := (/UnrealEngine.com/Marketplace:)bundle_offer` | 非推奨。代わりに/UnrealEngine.com/Marketplaceモジュールの`bundle_offer`を使う。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetPriceVBucks](GetPriceVBucks.md) | `price_vbucks`のV-Bucks価格を`float`で返す。 |
| [RestrictPaidRandomItems](RestrictPaidRandomItems.md) | `Player`に対して、有料のランダムアイテムが制限されていれば成功する（`<decides>`）。 |
| [RestrictDirectPromptsToPurchase](RestrictDirectPromptsToPurchase.md) | `Player`に対して、購入への直接誘導プロンプトが制限されていれば成功する（`<decides>`）。 |
| [BuyOffer](BuyOffer.md) | `Player`に`Offer`を購入させる。完了まで待機し（`<suspends>`）、結果を`logic`で返す。 |
| [GrantEntitlement](GrantEntitlement.md) | `Player`に`entitlement_type`の権利を`Count`個付与する。完了まで待機し（`<suspends>`）、結果を`logic`で返す。 |
| [GetPurchasedEntitlements](GetPurchasedEntitlements.md) | `Player`が購入済みの`entitlement_type`の権利を、型と個数のタプルの配列で返す。完了まで待機する（`<suspends>`）。 |
| [entitlement_change](entitlement_change.md) | `entitlement_change`を`/UnrealEngine.com/Marketplace`モジュールの同名型へ転送する型。 |
| [GetEntitlementsChangedEvent](GetEntitlementsChangedEvent.md) | `Player`の`entitlement_type`の権利が変化したときに通知される。プレイヤーと権利変化の配列のタプルを送る`listenable`を返す。 |
| [ConsumeEntitlement](ConsumeEntitlement.md) | `Player`の`entitlement_type`の権利を`Count`個消費する。完了まで待機し（`<suspends>`）、結果を`logic`で返す。 |
| [ShowOffersDialog](ShowOffersDialog.md) | `Player`に`Offers`のオファー一覧ダイアログを表示する。`?Title`でタイトルを指定できる。完了まで待機する（`<suspends>`）。 |

## 注意点
- 非推奨: `/UnrealEngine.com/Marketplace` モジュールの同名のものを使う。
