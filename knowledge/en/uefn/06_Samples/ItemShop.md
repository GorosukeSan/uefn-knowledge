# Buy an item with coins

> Summary: Use this for a shop where players press a button and spend collected coins on an item. Nothing is taken when the balance is too low.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background
When checking the balance and subtracting are written separately, it is easy to forget the check and end up with a negative balance.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }

coin_shop_device := class(creative_device):

    # Each activation of this trigger adds coins
    @editable
    EarnTrigger:trigger_device = trigger_device{}

    @editable
    BuyButton:button_device = button_device{}

    @editable
    Granter:item_granter_device = item_granter_device{}

    @editable
    BoughtMessage:hud_message_device = hud_message_device{}

    @editable
    ShortageMessage:hud_message_device = hud_message_device{}

    @editable
    CoinsPerEarn:int = 10

    @editable
    Price:int = 30

    var Coins:[agent]int = map{}

    OnBegin<override>()<suspends>:void =
        EarnSubscription := EarnTrigger.TriggeredEvent.Subscribe(OnEarn)
        BuySubscription := BuyButton.InteractedWithEvent.Subscribe(OnBuy)
        LeaveSubscription := GetPlayspace().PlayerRemovedEvent().Subscribe(Forget)
        defer:
            EarnSubscription.Cancel()
            BuySubscription.Cancel()
            LeaveSubscription.Cancel()
        Sleep(Inf)

    OnEarn(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            if (set Coins[Agent] = GetCoins(Agent) + CoinsPerEarn) {}

    OnBuy(Agent:agent):void =
        if (TrySpend[Agent, Price]):
            Granter.GrantItem(Agent)
            BoughtMessage.Show(Agent)
        else:
            ShortageMessage.Show(Agent)

    GetCoins(Agent:agent)<transacts>:int =
        Coins[Agent] or 0

    # Spend only if there is enough. Otherwise nothing changes
    TrySpend(Agent:agent, Cost:int)<decides><transacts>:void =
        Current := GetCoins(Agent)
        Current >= Cost
        set Coins[Agent] = Current - Cost

    Forget(Leaving:player):void =
        var Rest:[agent]int = map{}
        for (Agent -> Count : Coins, Agent <> Leaving):
            if (set Rest[Agent] = Count) {}
        set Coins = Rest
```

### How it flows
1. `OnBegin` subscribes to earning, buying and leaving, then keeps waiting.
2. When `EarnTrigger` fires, the activating agent's balance goes up.
3. When `BuyButton` is pressed, `TrySpend` checks and subtracts in one step.
4. If the payment succeeded the item is granted; otherwise the shortage message shows.

Payment and delivery are separate because a balance write can be rolled back while granting an item cannot be called in a failure context. So the reversible step is committed by the condition first, and the irreversible one runs after it.

### Explanation
#### Make check and payment one function that fails
```verse
# fragment
    TrySpend(Agent:agent, Cost:int)<decides><transacts>:void =
        Current := GetCoins(Agent)
        Current >= Cost
        set Coins[Agent] = Current - Cost
```
If `Current >= Cost` does not hold, the whole function fails right there and never reaches the `set`. "Can pay" and "has paid" become the same outcome, so a caller cannot forget the check.

`<decides>` makes it fail and `<transacts>` makes it reversible. With both, if a caller lists further conditions after it and one of them fails, the payment is undone too ([decides](../../verse-language/decides.md)).

#### Grant in the body, not in the condition
```verse
# fragment
        if (TrySpend[Agent, Price]):
            Granter.GrantItem(Agent)
            BoughtMessage.Show(Agent)
        else:
            ShortageMessage.Show(Agent)
```
`GrantItem` cannot be rolled back, so it cannot appear in a condition (V3512). That also means the payment is not refunded based on whether delivery worked. Because `else` is reached only when `TrySpend` fails, the shortage message is always accurate. If you add more conditions, give each reason its own `if`.

#### Treat a missing balance as zero
```verse
# fragment
    GetCoins(Agent:agent)<transacts>:int =
        Coins[Agent] or 0
```
Someone who never earned has no row, so `Coins[Agent]` fails. Deciding the default here means neither earning nor paying needs a "first time" branch. It is marked `<transacts>` so the `<decides>` function `TrySpend` can call it; a function with no specifier could not be called from there.

#### Separate "who" from the write
```verse
# fragment
        if (Agent := MaybeAgent?):
            if (set Coins[Agent] = GetCoins(Agent) + CoinsPerEarn) {}
```
The `trigger_device` event passes `?agent`, which is empty when no player caused it, so `?` gates the rest. The inner `if` exists only because the map write can fail. Merging the two would behave the same, but keeping "who is it" apart from "change the balance" reads better. The button's `InteractedWithEvent` passes an `agent`, so `OnBuy` has no such step.

#### Sleep(Inf) is what delays the unsubscribe
```verse
# fragment
        defer:
            EarnSubscription.Cancel()
            BuySubscription.Cancel()
            LeaveSubscription.Cancel()
        Sleep(Inf)
```
`defer` runs when its block is exited ([defer](../../verse-language/defer.md)). Without `Sleep(Inf)`, `OnBegin` would end right after subscribing, cancel all three, and leave a shop that never reacts. Keeping subscribe and cancel lines close together also makes a missing one easy to spot. In sessions that do not use the Verse VM, the outermost `defer` of a function may not run when it is stopped (not checked in UEFN). To be certain, keep the `cancelable` values in class variables and cancel them in `OnEnd`.

#### One wallet per person, removed on leave
The balance is keyed by `agent`, so it survives the body change on respawn. `Forget` removes a leaver's row by rebuilding the map from the players who stay ([failable idioms](../01_VerseLanguage/FailableIdioms.md)).

### How to place it
1. Place `coin_shop_device` in the level.
2. Set `EarnTrigger` to the trigger_device that gives coins.
3. Set `BuyButton` to a button_device and `Granter` to an item_granter_device with the product registered.
4. Set `BoughtMessage` and `ShortageMessage` to two hud_message_devices and write their texts in the details panel.
5. Set `CoinsPerEarn` and `Price`.

### Variations
#### Several products
Bundle button, price and granter into one `class<concrete>` and keep an array of them.

```verse
# fragment
shop_item := class<concrete>:
    @editable
    BuyButton:button_device = button_device{}

    @editable
    Granter:item_granter_device = item_granter_device{}

    @editable
    Price:int = 30

# Add everything below to coin_shop_device
@editable
Items:[]shop_item = array{}

# Grants the item if the buyer can pay
Sell(Buyer:agent, Item:shop_item):void =
    if (TrySpend[Buyer, Item.Price]):
        Item.Granter.GrantItem(Buyer)
```

```verse
# fragment
# Remembers which product was pressed. One per product
shop_listener := class:
    Owner:coin_shop_device
    Item:shop_item

    OnPressed(Buyer:agent):void =
        Owner.Sell(Buyer, Item)

# Add before the defer in OnBegin
ItemSubscriptions := for (Product : Items):
    Product.BuyButton.InteractedWithEvent.Subscribe(shop_listener{Owner := Self, Item := Product}.OnPressed)

# Add inside the defer in OnBegin
for (Subscription : ItemSubscriptions):
    Subscription.Cancel()
```

The event passes only the buyer, not which product's button it was. So one `shop_listener` holding its product is made per product, and its method is subscribed. Cancel these in the same `defer` as the others. Spawning one task per product that waits with `Await` also works, but a spawned task does not stop when `OnBegin` ends, so it would need its own way to stop ([spawn](../../verse-language/spawn.md)).

#### Once per player
Remember buyers in `var Bought:[agent]logic` and list "not bought yet, can pay, recorded" in one condition.

```verse
# fragment (replaces the condition in OnBuy)
if (not Bought[Agent]?, TrySpend[Agent, Price], set Bought[Agent] = true):
```

Merging is deliberate here: if any one of them fails, neither the payment nor the record remains. In exchange, `else` now receives both "already bought" and "not enough", so move the `Bought` check to an outer `if` if you want separate messages. Remove leavers in `Forget` as well.

## Anti-patterns
- A granter with no item registered grants nothing, so the player only loses coins.
- What happens to the item when the inventory is full is not verified in UEFN.
- The balance lasts for the session only. To keep it, use save data ([SaveDataPatterns](../01_VerseLanguage/SaveDataPatterns.md)).

Verification: the sample and fragments are type-checked on v44.10. Behavior in UEFN is unverified.

## Related
- [Items and inventory](../04_Gameplay_Platform/ItemsInventoryAndClassSetup.md)
- [Failure and rollback](../01_VerseLanguage/FailableRollback.md)
- [Staged upgrades](UpgradeStation.md)
