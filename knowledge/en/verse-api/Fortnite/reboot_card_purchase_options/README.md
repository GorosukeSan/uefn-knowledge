# reboot_card_purchase_options

> Summary: reboot_card_purchase_options
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
reboot_card_purchase_options<public> := class<concrete><final>:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `CostToPurchaseRebootCard` | `var CostToPurchaseRebootCard<public>:int = external {}` | Determines how much of the set currency it costs to purchase an eliminated player's reboot card. Clamped between `0` and `99999`. |
| `ShowItemRarityOnInteractPrompt` | `var ShowItemRarityOnInteractPrompt<public>:logic = external {}` | Determines if the item's rarity is displayed to the player if they are missing resources. |
| `CanPurchaseExpiredRebootCard` | `var CanPurchaseExpiredRebootCard<public>:logic = external {}` | Determines if players can purchase a reboot card when the timer has expired. |
