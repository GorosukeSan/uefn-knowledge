# reboot_card_purchase_options

> 要約: リブートカードの購入に関する設定をまとめたクラス。購入コスト（`CostToPurchaseRebootCard`）、レアリティ表示、期限切れカードの購入可否を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
reboot_card_purchase_options<public> := class<concrete><final>:
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CostToPurchaseRebootCard` | `var CostToPurchaseRebootCard<public>:int = external {}` | Determines how much of the set currency it costs to purchase an eliminated player's reboot card. Clamped between `0` and `99999`. |
| `ShowItemRarityOnInteractPrompt` | `var ShowItemRarityOnInteractPrompt<public>:logic = external {}` | Determines if the item's rarity is displayed to the player if they are missing resources. |
| `CanPurchaseExpiredRebootCard` | `var CanPurchaseExpiredRebootCard<public>:logic = external {}` | Determines if players can purchase a reboot card when the timer has expired. |
