# Marketplace (module-level functions and values)
> Summary: The module for selling items for V-Bucks inside your island. It has the types that define a product, and functions to open the purchase screen, check ownership, grant and consume.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Marketplace`

## From product to sale
1. Define the right a player buys as a class derived from [entitlement](../entitlement/README.md). This is what the buyer owns.
2. Define the price and how it is sold as a class derived from [entitlement_offer](../entitlement_offer/README.md). Make the price with `MakePriceVBucks`.
3. Open the purchase screen with `BuyOffer`. For a screen that lists several products, use `ShowOffersDialog`.
4. When a player joins, check what they own with `GetPurchasedEntitlements` and hand out the effects again.
5. Receive changes during the session with `GetEntitlementsChangedEvent`.

If players only need to buy an object placed in the world, [offer_interactable_component](../offer_interactable_component/README.md) is enough. It already opens the purchase screen.

## How to use it
This class opens the purchase screen only for players who do not own the product yet. Use it for products that are not used up (`Consumable` is `false`).

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

purchase_desk := class:
    # Players with the purchase screen open
    var BusyPlayers:[]player = array{}

    # true if the player owns the product in the end
    BuyOnce(Player:player, Offer:entitlement_offer)<suspends>:logic =
        if (BusyPlayers.Find[Player]):
            return false
        # Do not prompt restricted players
        if (RestrictDirectPromptsToPurchase[Player]):
            return false

        set BusyPlayers += array{Player}
        defer:
            set BusyPlayers = BusyPlayers.RemoveAllElements(Player)

        Owned := GetPurchasedEntitlements(Player, Offer.EntitlementType)
        if (Owned[0](1) > 0):
            true
        else:
            BuyOffer(Player, Offer)
```

`BuyOffer` does not return until the screen closes. Call this from an event handler as `spawn{Desk.BuyOnce(Player, Offer)}`; `BusyPlayers` turns away a second request from the same player.

`BuyOffer` returns whether the purchase was made, so closing the screen without buying is also `false`. `BuyOnce` also returns `true` for a player who already owns the product. Hand out the effect only after you receive `true`.

## Behavior and notes
### Leave out players you must not prompt
Country, age, platform or the player's own settings can restrict purchase prompts and paid random items. These functions **succeed when the player is restricted**. Inside `if (RestrictDirectPromptsToPurchase[Player])` goes the code for not showing the prompt. It is easy to read it the other way round, so check what is inside the `if`.

For paid random products, also check `RestrictPaidRandomItems[Player]`.

### Pass your own type when checking ownership
Passing the base type `entitlement` itself does not tell you what a player owns. According to the digest, `GetPurchasedEntitlements(Player, entitlement)` never returns. In a v44.00 test it came back within a second with 0 results, so this may depend on the version or environment. Either way it cannot be used to check ownership.

The digest also says that passing it to `GetEntitlementsChangedEvent` is a runtime error. On v44.00, subscribing alone produced neither an error nor an event, so the mistake went unnoticed.

To check all products at once, make one class in between, derive every product from it and pass that class. The result includes entitlements of derived types.

Each element of the result is a pair of the entitlement and its count. Read the count with `Owned[0](1)`. The array is empty if the player owns none.

### Ownership can also go away
`GetEntitlementsChangedEvent` arrives for refunds and moderation as well as purchases. `Quantity` is the total now and `Change` the difference. Prepare code that removes the effect when `Quantity` reaches 0.

### Granting and consuming
`GrantEntitlement` hands out an entitlement without the purchase screen. According to the digest it is granted as long as it fits within `MaxCount`, and the function does not check restrictions based on declarations such as `PaidRandomItem`. Check yourself, before the call, whether a restricted player may receive it.

`ConsumeEntitlement` reduces a consumable product. It fails for a product that is not consumable or when the player has too few. Both functions take time, so show the effect only after `true` comes back.

### Prices
`MakePriceVBucks` keeps -1 or 1.5 as they are (v44.00). The official documentation asks for 50 to 5,000 V-Bucks in steps of 50, but a mistake goes unnoticed when the price is made. Write fixed amounts, and read them with `GetPriceVBucks` ([price_vbucks](../price_vbucks/README.md)).

### Purchases before publishing are trial runs
According to the official documentation, edit sessions (Live Edit) and private playtests count as debug sessions. A purchase there does not deduct V-Bucks, and both purchased and granted entitlements are removed when the session ends. Test the code that checks ownership and hands effects out again within the same session. Real sales start once the island is published.

## Declaration
```verse
# Displays the Epic purchase UI to the player to purchase the `Offer`.
# Returns true if an offer was purchased.
BuyOffer<native><public>(Player:player, Offer:offer)<suspends>:logic

# Shows the Epic provided store front contain the specified `Offers`.
ShowOffersDialog<native><public>(Player:player, Offers:[]offer, ?Title:message = external {})<suspends>:void

# Get all available `entitlement`s for `Player`, along with the number of those `entitlement`s.
# This includes finding `entitlement`s of derived types.
# Calling GetPurchasedEntitlements(Player, entitlement) will suspend forever.
GetPurchasedEntitlements<native><public>(Player:player, entitlement_type:subtype(entitlement))<suspends>:[]tuple(entitlement_type, int)

# Used to listen for entitlement change events during a game session.
# Runtime error if `entitlement` is used directly.
GetEntitlementsChangedEvent<native><public>(Player:player, entitlement_type:subtype(entitlement)):listenable(tuple(player, []entitlement_change(entitlement_type)))

@available {MinUploadedAtFNVersion := 3800}
# Grant an entitlement directly to `Player`.
# This function does not gate granting entitlements based on EntitlementDisclosures.
# Entitlements are always granted assuming they match the MaxCount requirement.
GrantEntitlement<native><public>(Player:player, entitlement_type:concrete_subtype(entitlement), ?Count:int = external {})<suspends>:logic

@available {MinUploadedAtFNVersion := 3800}
# Consumes a consumable `entitlement`.
# Fails if:
# * The `entitlement` is not consumable.
# * The `Player` does not own requested `Count` of `entitlement`.
ConsumeEntitlement<native><public>(Player:player, entitlement_type:concrete_subtype(entitlement), ?Count:int = external {})<suspends>:logic

# Informs if usage of direct prompts to purchase is restricted for `Player`.
RestrictDirectPromptsToPurchase<native><public>(Player:player)<decides><reads>:void

# Informs if usage of paid random items is restricted for `Player`
# due to platform, territory, age, or user configuration restrictions.
RestrictPaidRandomItems<native><public>(Player:player)<decides><reads>:void

MakePriceVBucks<native><public>(Amount:float)<converges>:price_vbucks

GetPriceVBucks<native><public>(P:price_vbucks):float
```

## Functions
| Function | Description |
| --- | --- |
| `BuyOffer` | Opens the purchase screen and waits until it closes. `true` if a purchase was made. |
| `ShowOffersDialog` | Opens a storefront with the given offers and waits until it closes. `?Title` sets a heading. |
| `GetPurchasedEntitlements` | Returns the entitlements a player owns with their counts. |
| `GetEntitlementsChangedEvent` | Returns the event sent when the number of entitlements changes. |
| `GrantEntitlement` | Grants an entitlement without a purchase. `?Count` sets how many. |
| `ConsumeEntitlement` | Uses up a consumable entitlement. `false` if it could not. |
| `RestrictDirectPromptsToPurchase` | Succeeds if purchase prompts are restricted for this player. |
| `RestrictPaidRandomItems` | Succeeds if paid random items are restricted for this player. |
| `MakePriceVBucks` | Makes a price in V-Bucks. |
| `GetPriceVBucks` | Returns the price as a number. |

## Related
- [Selling inside your island (from definition to restoring)](../../../uefn/04_Gameplay_Platform/EntitlementsAndOffers.md)
- [Checking the monetization guidelines](../../../uefn/04_Gameplay_Platform/MonetizationGuidelineChecks.md)
