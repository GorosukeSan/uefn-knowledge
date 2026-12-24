# entitlement
> Summary: The right a player owns after buying a product in your island. It says how many they can hold, whether using it reduces it, and what you must declare for the sale.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Marketplace`

## When to use it
Create one class derived from `entitlement` per product. Without `<concrete>`, the purchase system cannot use it.

Set `Consumable` to `true` for things that are used up (potions, cheer points) and to `false` for things that stay after one purchase (extra stages, looks). A player can hold one of a non-consumable product and up to `MaxCount` of a consumable one. The official documentation sets `MaxCount` to 1 for non-consumable products and limits it to 10,000,000 for consumable ones.

The price does not go here. How it is sold belongs to [entitlement_offer](../entitlement_offer/README.md), so the same right can be sold at different prices.

## How to use it
This file defines one consumable product. `Icon` has no default picture, so always give it a texture of your project.

```verse
# fragment: replace PotionIcon with the name of a texture in your project
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

PotionName<localizes><public>:message = "Healing Potion"
PotionDescription<localizes><public>:message = "Fully restores your health when used"
PotionShortDescription<localizes><public>:message = "Restores all health"

potion_entitlement<public> := class<concrete>(entitlement):
    var Name<override>:message = PotionName
    var Description<override>:message = PotionDescription
    var ShortDescription<override>:message = PotionShortDescription
    var Icon<override>:texture = PotionIcon
    Consumable<override>:logic = true
    MaxCount<override>:int = 10
    ConsequentialToGameplay<override>:logic = true
```

You pass the type (`potion_entitlement`), not a value, so `MaxCount` and the icon cannot change while the island runs. Make separate classes if they need to differ.

## Behavior and notes
`PaidRandomItem`, `PaidArea` and `ConsequentialToGameplay` are declarations, not behavior. Set them to `true` for every product they apply to. The digest explicitly requires `ConsequentialToGameplay` for products that give players a meaningful advantage in your island. It is not needed when everyone can get the same advantage for free, or for a difference in looks that does not affect the outcome.

For a `PaidRandomItem` product, show the odds of each content before the purchase. Check [RestrictPaidRandomItems](../Marketplace/README.md) and do not sell it to players for whom paid random items are restricted.

The texts on the purchase screen have limits. The official documentation allows 50 characters for `Name`, 500 for `Description` and 100 for `ShortDescription`.

## Declaration
```verse
# An entitlement that is tracked by the commerce system.
# 
# * A player may only have one `entitlement` if the entitlement is not consumable.
# * A player may have `MaxCount` of a consumable entitlement.
# * Your derived type must be <concrete> to be used by the purchase system.
# * If the entitlement you are selling gives players a meaningful advantage in your island, you must set ConsequentialToGameplay to true.
entitlement<native><public> := class<castable>(has_icon, has_description):
    MaxCount<native><public>:int = external {}

    Consumable<native><public>:logic = external {}

    PaidRandomItem<native><public>:logic = external {}

    PaidArea<native><public>:logic = external {}

    ConsequentialToGameplay<native><public>:logic = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `MaxCount` | `int` | How many of a consumable product a player can hold. Defaults to 1. |
| `Consumable` | `logic` | `true` if using the product reduces it. |
| `PaidRandomItem` | `logic` | `true` for a paid product with random contents. |
| `PaidArea` | `logic` | `true` for access to a paid area. |
| `ConsequentialToGameplay` | `logic` | `true` for a product that gives an advantage in the game. |

## Related
- [Marketplace (from product to sale)](../Marketplace/README.md)
- [Selling inside your island](../../../uefn/04_Gameplay_Platform/EntitlementsAndOffers.md)
