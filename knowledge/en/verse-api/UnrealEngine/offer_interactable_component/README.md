# offer_interactable_component

> Summary: A component that opens the purchase screen when a player interacts with an object. Put a product into `Offer` and you have a place to sell it.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Marketplace`

## When to use it
It suits a shop where players walk up to products on a shelf and buy them one at a time. Add the component to the entity players see and set `Offer` to the product ([offer](../offer/README.md)) in the editor.

To list several products on one screen, or to show your own confirmation first, call `ShowOffersDialog` or `BuyOffer` of [Marketplace](../Marketplace/README.md) yourself.

## How to use it
To limit who can buy, derive a class and override `CanInteract`.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

# Add it to an entity and set the product to sell in Offer
shop_shelf_component := class(offer_interactable_component):

    CanInteract<override>(Agent:agent)<decides><reads>:void =
        (super:)CanInteract[Agent]
        Player := player[Agent]
        # Players for whom purchase prompts are restricted cannot interact
        not RestrictDirectPromptsToPurchase[Player]
```

A player for whom it fails cannot interact. Call `(super:)CanInteract[Agent]` first to keep the original conditions. To close the shop during part of a round, add that condition in the same place.

## Behavior and notes
### A successful interaction is not a purchase
`OnSucceed` and `SucceededEvent` only tell you that the interaction finished. The player may still close the purchase screen. Hand out the effect after `GetEntitlementsChangedEvent` reports more of the entitlement ([entitlement_change](../entitlement_change/README.md)).

### The text shown
By default the text contains the name and price of the product. On v44.00, a product at 100 V-Bucks read `Inspect <product name> / <img id="MTXIcon"/> 100`. Override `InteractMessage` to change it.

### CanInteract succeeds even after Disable
Calling `CanInteract[Agent]` succeeded after `Disable()` and also before the component was in the scene (v44.00). To find out whether the shop is open, check `IsEnabled[]` as well.

### Calling super when you override
`SucceededEventHandle` is filled when the component enters the scene (v44.00). If you override `OnBeginSimulation` and forget `(super:)OnBeginSimulation()`, this setup is skipped.

## Declaration
```verse
offer_interactable_component<native><public> := class(interactable_component):
    @editable
    var Offer<public>:offer

    var SucceededEventHandle<public>:?cancelable = external {}

    CanInteract<native><native_callable><override>(Agent:agent)<decides><reads>:void

    OnBeginSimulation<override>():void = external {}

    OnSucceed<protected>(Agent:agent):void = external {}

    InteractMessage<override>(Agent:agent)<decides><reads>:message = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Offer` | `offer` | The product to sell. Always set it in the editor. Verse can change it too. |
| `SucceededEventHandle` | `?cancelable` | The subscription the component itself uses. Empty before it enters the scene. |

## Functions
| Function | Description |
| --- | --- |
| `CanInteract` | Succeeds if the player can interact. Override it to add conditions. |
| `InteractMessage` | Returns the text shown to a nearby player. |
| `OnBeginSimulation` | Does the setup when the component enters the scene. |
| `OnSucceed` | Called when the interaction succeeds. It is `<protected>`, so only derived classes can call it. |

## Related
- [Marketplace (from product to sale)](../Marketplace/README.md)
- [Selling inside your island](../../../uefn/04_Gameplay_Platform/EntitlementsAndOffers.md)
