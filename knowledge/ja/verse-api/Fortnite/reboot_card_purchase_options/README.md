# reboot_card_purchase_options

> 要約: リブートカードを買うときの値段と条件をまとめたクラスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
[reboot_van_device](../reboot_van_device/README.md)の`PurchaseRebootCardOptions`に入れます。使われるのは`CanPurchaseRebootCard`が`true`のときだけなので、2つを組で設定します。

```verse
# 倒された仲間のカードを、300 で買えるようにする
Options := reboot_card_purchase_options{}
set Options.CostToPurchaseRebootCard = 300
set Options.CanPurchaseExpiredRebootCard = true
set RebootVan.PurchaseRebootCardOptions = option{Options}
set RebootVan.CanPurchaseRebootCard = true
```

払う通貨は、デバイスの設定で選んだ物です。ここで決めるのは枚数だけです。

## 宣言
```verse
reboot_card_purchase_options<public> := class<concrete><final>:
    # Determines how much of the set currency it costs to purchase an eliminated player's reboot card. Clamped between `0` and `99999`.
    var CostToPurchaseRebootCard<public>:int = external {}

    # Determines if the item's rarity is displayed to the player if they are missing resources.
    var ShowItemRarityOnInteractPrompt<public>:logic = external {}

    # Determines if players can purchase a reboot card when the timer has expired.
    var CanPurchaseExpiredRebootCard<public>:logic = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `CostToPurchaseRebootCard` | `int` | カードの値段（0〜99999）。 |
| `ShowItemRarityOnInteractPrompt` | `logic` | 払う物が足りないときに、そのアイテムのレアリティを見せるか。 |
| `CanPurchaseExpiredRebootCard` | `logic` | 期限の切れたカードも買えるようにするか。 |
