# reboot_card_purchase_options

> Summary: The price and conditions for buying a Reboot Card.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Set it as `PurchaseRebootCardOptions` of a [reboot_van_device](../reboot_van_device/README.md). It is used only while `CanPurchaseRebootCard` is `true`, so set the two together.

```verse
# Let teammates buy an eliminated player's card for 300
Options := reboot_card_purchase_options{}
set Options.CostToPurchaseRebootCard = 300
set Options.CanPurchaseExpiredRebootCard = true
set RebootVan.PurchaseRebootCardOptions = option{Options}
set RebootVan.CanPurchaseRebootCard = true
```

The currency is the one chosen on the device. This only sets the amount.

## Declaration
```verse
reboot_card_purchase_options<public> := class<concrete><final>:
    # Determines how much of the set currency it costs to purchase an eliminated player's reboot card. Clamped between `0` and `99999`.
    var CostToPurchaseRebootCard<public>:int = external {}

    # Determines if the item's rarity is displayed to the player if they are missing resources.
    var ShowItemRarityOnInteractPrompt<public>:logic = external {}

    # Determines if players can purchase a reboot card when the timer has expired.
    var CanPurchaseExpiredRebootCard<public>:logic = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `CostToPurchaseRebootCard` | `int` | The price of a card (0-99999). |
| `ShowItemRarityOnInteractPrompt` | `logic` | Whether to show the item's rarity when the player lacks resources. |
| `CanPurchaseExpiredRebootCard` | `logic` | Whether a card can still be bought after its timer expires. |
