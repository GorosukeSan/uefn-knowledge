# Atomic updates with transactions (commit consume + grant together)

> Summary: For work where both halves must succeed, such as "pay, then grant", simply lining up `<transacts>` operations inside a `<decides><transacts>` function rolls everything back automatically if any step fails. If a no_rollback operation (such as a currency API) is mixed in, write a manual compensation step or collapse the work into a single write. This page is the canonical source for how to write atomic updates (section 5 of [02_SceneGraphDesign/SceneGraphItemPatterns](../02_SceneGraphDesign/SceneGraphItemPatterns.md) only gives item-specific notes and a pointer).
> Applies to: UEFN v43.00 | Confidence: Official docs (the code example in section 1 is Unverified)

## Problem / Background
- States such as "cost consumed but the grant failed" or "only one half was saved" are easy to leave gaps in when you write refund handling by hand.
- A Verse transaction can only roll back `<transacts>` operations. no_rollback operations (for example some currency-spend APIs, creating a message with arguments via `<localizes>`, device Activate-type calls) cannot be rolled back and cannot be called inside a failure context (3512).

## Solution

### 1. If everything is `<transacts>`, line it up in a `<decides><transacts>` function
Inventory operations such as `RemoveItem` / `SetStackSize` / `AddItemDistribute` are `<transacts>`. Put the consume and the grant in one `<decides><transacts>` function and have the caller call it in a failure context. If the grant fails, the consume is undone automatically. Because the consume happens first, you also get the advantage that the grant can use the slot freed by the payment.
#### When everything must succeed before anything is committed
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Itemization }

# A shop component. Call Buy from the code that handles the buy button
shop_component<public> := class<final_super>(component):

    # Removes every cost item. If any one cannot be removed, the whole function fails
    ConsumeCostItems<private>(Inv:inventory_component, CostItems:[]entity)<decides><transacts>:void =
        for (Item : CostItems):
            Inv.RemoveItem(Item).GetSuccess[]     # result type -> failable expression

    # Removes the item to swap out if there is one, then adds the new item
    SwapAndAdd<private>(Inv:inventory_component, Swap:?entity, NewItem:entity)<decides><transacts>:void =
        if (Target := Swap?):
            Inv.RemoveItem(Target).GetSuccess[]
        Inv.AddItemDistribute(NewItem).GetSuccess[]

    # Puts the payment and the grant together. If anything fails, the payment is undone too
    TradeCost<private>(Inv:inventory_component, CostItems:[]entity, Swap:?entity, NewItem:entity)<decides><transacts>:void =
        ConsumeCostItems[Inv, CostItems]
        SwapAndAdd[Inv, Swap, NewItem]

    # Caller: call it in a failure context (an if condition) and branch the display on the result
    Buy<public>(Inv:inventory_component, Costs:[]entity, Swap:?entity, NewItem:entity):void =
        if (TradeCost[Inv, Costs, Swap, NewItem]):
            Print("purchased")
        else:
            Print("could not purchase")
```
(type-checked, v44.00)
- Key point: an API that returns a `result` type can be converted to a failable expression, "fail if there is an error", with `R.GetSuccess[]`. Avoid double negatives such as `not R.GetError[]`. The `GetSuccess[]` form itself builds in v43.00 (see section 2-1 of [VersionMigration](VersionMigration.md)). This code example as a whole, which uses the inventory API, is Unverified.

### 2. If no_rollback is mixed in, write "pre-check, consume, refund on failure" by hand
Example: if spending currency is no_rollback, write the compensation steps: first check that the grant is possible, then consume, then refund if the grant fails.

### 3. Collapse persistent data into "one write"
Do not save the coin subtraction and the unlock flag separately. Put both in a new save record and do `set SaveData[Player] = NewData` exactly once (see [SaveDataPatterns](SaveDataPatterns.md)). If a later step (such as auto-equip) fails, do not cancel the purchase itself; express it with a result enum (a value such as "purchased, equip failed").

### 4. Backing from the official docs
- (Official docs) If a `<decides><transacts>` function fails after a `set`, all earlier `set`s are undone. Writing "subtract first, then check balance >= 0" needs no manual rollback.
```verse
using { /Verse.org/Simulation }

# A class holding gold. Call TryPay in an if condition from the purchase code
wallet<public> := class:
    var Gold<public>:int = 0

    # Subtract first, then check the balance
    TryPay<public>(Cost:int)<decides><transacts>:void =
        set Gold -= Cost
        Gold >= 0                # if this fails, the subtraction above is undone too

    # Caller: the subtraction stays only on success
    BuyPotion<public>():void =
        if (TryPay[50]):
            Print("bought it ({Gold} left)")
        else:
            Print("not enough gold (have {Gold})")
```
(type-checked, v44.00)
- (Official docs) Conversely, a record you want to keep even on failure (such as an attempt counter) disappears if you put it inside the failure context (see [FailableRollback](FailableRollback.md)).
- (Official docs) An expression containing `set` can only be used in a `<transacts>` context. State `<transacts>` explicitly on functions that change state. A function with no specifier is no_rollback (Build-verified (v43.00); see section 6 of [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)).
- Subscribe / Cancel also take part in transactions. In the v43 digest, `subscribable.Subscribe` (implemented by `event`, `proxy_listenable` and device listenables) and `cancelable.Cancel` are both `<transacts>` (rollback-capable), can be called inside a failure context, and are treated as rolled back on failure (declared in the digest; consistent with the Book of Verse). Runtime confirmation that a subscription actually disappears or remains is still Unverified. It reads better to store subscriptions and cancelables outside the failure context.

## Anti-patterns
- Doing the consume and the grant in separate `if`s and undoing by hand when the grant fails (a breeding ground for missed undos and double grants).
- Trying to put a no_rollback operation in a `<decides><transacts>` function (the build fails with 3512).

## Related
- [FailableRollback](FailableRollback.md)
- [SaveDataPatterns](SaveDataPatterns.md)
- [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)
- [SubscriptionLifecycle](SubscriptionLifecycle.md)
- [`SceneGraphItemPatterns.md`](../02_SceneGraphDesign/SceneGraphItemPatterns.md)
