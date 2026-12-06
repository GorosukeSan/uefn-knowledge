# In-island transactions (entitlement / entitlement_offer)

> Summary: Defining V-Bucks products, purchasing, checking ownership and restoring it on join, and checklist items. Use it when selling paid items in an island, or when creating quests and rewards with the v43 Progression API. Symptoms such as `GetPurchasedEntitlements` never returning, `BuyOffer` never returning, or quests that cannot be written because of 3600 / 3506 / 3509 are covered here too.
> Applies to: UEFN v43.00 | Confidence: Mostly Partially verified (v43.00); each section carries its own marker

## Problem / Background
- Passing the base `entitlement` to `GetPurchasedEntitlements` never returns.
- `BuyOffer` does not return until the purchase screen closes (suspends).
- Right after joining, the ownership check takes a few seconds, and an equipment restore that ran before it does not know about ownership.
- As of v43.00, `price_vbucks` is internal, so the price cannot be displayed on screen.
- V-Bucks purchases work only on a published island; in an edit session you can only check the screen flow.
- If you copy and paste an Offer and leave `EntitlementType` pointing at another product, buying grants the other product and ownership checks go wrong.

## Solution

### 1. Definition: one module per product, in two layers of info and definition
- Put the `<localizes>` name, description, short description and icon in an info module, and the entitlement and offer classes in a definition module. One module per product avoids name collisions.
- Both the entitlement subclass and the offer subclass are `<concrete>`. Non-consumables use `Consumable=false` and `MaxCount=1`. Consumables use `Consumable=true` and a limit.
- Products that give a gameplay advantage get `ConsequentialToGameplay=true`.

```verse
# fragment: ItemInfo is another module that holds the name, description and icon (the icon texture is referenced from an asset module)
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Assets }   # texture

ItemA<public> := module:
    # The display text and icon refer to the <localizes> message / texture placed in the info module
    item_a_entitlement<public> := class<concrete>(entitlement):
        var Name<override>:message = ItemInfo.Name
        var Description<override>:message = ItemInfo.Description
        var ShortDescription<override>:message = ItemInfo.ShortDescription
        var Icon<override>:texture = ItemInfo.Icon
        Consumable<override>:logic = false
        MaxCount<override>:int = 1
    item_a_offer<public> := class<concrete>(entitlement_offer):
        var Name<override>:message = ItemInfo.Name
        var Description<override>:message = ItemInfo.Description
        var ShortDescription<override>:message = ItemInfo.ShortDescription
        var Icon<override>:texture = ItemInfo.Icon
        EntitlementType<override>:concrete_subtype(entitlement) = item_a_entitlement
        Price<override>:price_dimension = MakePriceVBucks(300.0)
```

### 2. Purchase: spawn it and guard against in-progress purchases
- Spawn `BuyOffer(Player, offer{})` on each selection, and do not accept another while the same player's purchase is in progress.
- If product info holds both an optional "in-game currency price" and an optional "Offer", and you branch (currency purchase if there is a currency price, otherwise purchase with the Offer), one store UI can handle both. Receive the Offer as `@editable ?concrete_subtype(entitlement_offer)` and get the Entitlement type with `offer{}.EntitlementType`.
- Exclude players for whom `RestrictDirectPromptsToPurchase[Player]` succeeds (the purchase UI cannot be shown because of age or region) from the purchase flow.
- Free grants use `GrantEntitlement` and consumption uses `ConsumeEntitlement`. Both are suspends, so spawn them from handlers.

### 3. Ownership check and restore: check on join + watch for changes
- The source of truth for ownership is Epic's side. Do not write it to saves; hold it as "unlocked only for this session" and discard it on leave.
- At round start and on mid-game join, spawn one task per player × concrete Entitlement type and check with `GetPurchasedEntitlements(Player, Type)`. The return value is an array, and the owned count is judged by the second element of the tuple, as in `Result[0](1) > 0`.
- Do the check **only once on join**. If every watcher spawned per type redoes the check of all types each time, it becomes E² calls of `GetPurchasedEntitlements` per player for E types (a design found by reading code; Unverified). Creating an intermediate abstract class common to the product types (`class<abstract>(entitlement)`) and passing it may return all subclasses in a single call (the digest comment only says "passing the base `entitlement` does not return"). Whether an intermediate class returns is Unverified, so confirm it in a live session.
- Then watch for changes with a loop of `GetEntitlementsChangedEvent(Player, Type).Await()` (this also reflects purchases made outside the island or in another session). The second value returned by `Await()` is an array of changes; unlock if an element's `Quantity > 0`. End the loop by racing it against the player's leave event.
- After the ownership check completes, run the equipment restore once more (the restore right after joining runs before the check).
- There is no confirmed procedure for handling refunds and revocations. In the example that watches for changes and only "unlocks on `Quantity > 0`", nothing re-locks when `Quantity` becomes 0 (there are also examples that do not watch and only check on join).
- Unverified: whether `GetEntitlementsChangedEvent` fires on a refund or revocation, and whether `Quantity` becomes 0 then. To support it, add "revoke the unlock when `Quantity <= 0`" and test it on a published island.

### 4. Checklist items
- Mechanically check that Offers and Entitlements correspond one to one (for example, grep that the module name of the offer matches the module name of its `EntitlementType`).
- `/Fortnite.com/Marketplace` is deprecated (warning 2009). Use `/UnrealEngine.com/Marketplace` ([ApiVersionMigration](ApiVersionMigration.md)). In the v43.00 digest, the whole `/Fortnite.com/Marketplace` module is a `@deprecated` alias of `/UnrealEngine.com/Marketplace` (17 entries including `ConsumeEntitlement`).
- **Before building your own interaction that sells an offer, check whether the standard `offer_interactable_component` (`/UnrealEngine.com/Marketplace`, a subclass of `interactable_component`; `@editable var Offer:offer`) is enough** (v43.00 digest). The standard side handles the already-purchased check and showing the purchase UI. Behaviour in a live session is Unverified.

### 5. Quests (the v43 Progression API) and rewards
- The Progression API was redesigned in v43.00 (`/Verse.org/Progression`, `/UnrealEngine.com/Progression`, `/Fortnite.com/Progression`, `@available {MinUploadedAtFNVersion := 4300}`). The v42 way of writing is a compile error (Build-verified (v43.00) → section 2 of [ApiVersionMigration](ApiVersionMigration.md)).
- Structure (digest):
  - `quest` is a subclass of `objective`. `basic_quest` is `quest` + `has_objective` + `has_quest_rewards`; it completes automatically when its `Objective` completes, and grants `Rewards` only when it ended successfully.
  - A quest always belongs to exactly one `quest_collection` (specify `Collection` in the archetype; without it you get 3600). To show it on Fortnite's quest screen, put it in a `fort_quest_collection`.
  - `basic_quest` itself has no `Name` / `Description` / `ShortDescription` / `Icon`. Implement `has_quest_presentation` (`has_icon` + `has_description`) to give the display information.
  - Rewards are subclasses of `quest_reward` (`entitlement_quest_reward` is one). Change rewards with `SetRewards(...)` (`set Quest.Rewards` gives 3509).
  - `Join` / `Abandon` / `Activate` / `Complete` return a result, not `<decides>`. Check with `GetSuccess[]` / `GetError[]`.

#### Behaviour confirmed in a live session (Partially verified (v43.00))
- **Joining**: `Join` on a quest placed in a `fort_quest_collection{}` with `agent_quest_participant{Agent := Player}` and `quest_participant_info{}` succeeds and `OnJoin` is called. The default of `quest_participant_info{}` is Contribute / Observe / Receive all true.
- **Progress**: `progress_objective` completes automatically when Progress reaches `RequiredProgress` or more. It completes with `SetProgress` even if not Activated (boundary caveat → 7d of [01_VerseLanguage/ApiBehaviorGotchas](../01_VerseLanguage/ApiBehaviorGotchas.md)).
- **Completion and rewards**: when the objective completes, the `basic_quest` also becomes Complete and `quest_reward.OnGrant` is called automatically (confirmed with your own subclass of `quest_reward`; one participant gave one Membership). You do not need to call `GrantRewards` yourself.
- **Abandon**: `Abandon` returns ok and `OnAbandon` is called. The quest itself stays Active (it continues for the other participants).
- **Objective state**: a second `Activate` is err. `Complete` is ok even the second time and `OnComplete` is called again (not idempotent). `Complete` also works on an objective that was not Activated. `CompleteEvent` arrives.
- **Presentation**: once you implement `has_quest_presentation`, you must initialize `ShowNotification` / `AllowFavorite` / `Categories` and `Icon` / `Name` / `Description` / `ShortDescription` in the archetype (without them you get 3600). `SetShowNotification` / `SetAllowFavorite` work (create with false then set true, and the read-back is true). Subclasses of `quest_reward` also need `Icon` / `Name` / `Description` / `ShortDescription` initialized.

A function that creates a quest and makes a player join it (type-checked, v44.00; runtime behaviour as marked in the text). The caller receives the returned `progress_objective` and advances it with `SetProgress`.

```verse
using { /Verse.org/Simulation }
using { /Verse.org/Progression }
using { /Verse.org/Assets }
using { /UnrealEngine.com/Progression }
using { /Fortnite.com/Progression }

QuestText<localizes>(S:string):message = "{S}"

coin_reward := class(quest_reward):
    # Memberships are the participants whose Receive is true
    OnGrant<override>(Memberships:[]quest_membership)<transacts>:void =
        Print("Granting reward: {Memberships.Length} players")

collect_quest := class(basic_quest, has_quest_presentation){}

StartCollectQuest(Player:agent, Collection:quest_collection, Icon:texture):progress_objective =
    Goal := progress_objective{RequiredProgress := 5.0}
    Quest := collect_quest:
        Objective := Goal
        Collection := Collection
        Icon := Icon
        Name := QuestText("Collect apples")
        Description := QuestText("Collect 5 apples")
        ShortDescription := QuestText("5 apples")
        ShowNotification := true
        AllowFavorite := false
        Categories := array{}
    Reward := coin_reward:
        Icon := Icon
        Name := QuestText("Coins")
        Description := QuestText("Receive coins")
        ShortDescription := QuestText("Coins")
    Quest.SetRewards(array{Reward})
    Joined := Quest.Join(agent_quest_participant{Agent := Player}, quest_participant_info{})
    if (not Joined.GetSuccess[]) then Print("Join failed")
    Quest.Activate()
    Goal   # advance progress with Goal.SetProgress(...). When it reaches 5 the quest completes and the reward is granted
```
- `Complete` is not idempotent, so before calling it yourself, check that `State` is not already Complete. A custom objective that grants rewards in `OnComplete` will grant them twice.
- To wait for completion use `Quest.CompleteEvent` or the collection's `CompleteEvent`. The structure `race { progress update / completion event.Await() }` works as is.
- Unverified as of v43.00: whether it actually appears on the quest screen (not seen on screen), whether a participant with `Receive` set to false is excluded from rewards, and whether `entitlement_quest_reward` actually grants an entitlement.

### 6. Decide ownership of "buy once, keep forever" items by entitlement (registration confirmed by build and startup log (v43.10); the purchase itself not observed in a live session)
- Decide ownership by the presence of an entitlement, not by saves. On join and at moments when the item is removed (such as leaving an area), "if owned and not in hand, give one".
- When making it by duplicating the prefab of an existing consumable version, always give the item a different ID (with the same ID, count saving collides with the consumable version). It does not decrease with use, so lengthen the use interval to prevent spamming.
- For a subclass that changes the display name, set it in `OnAddedToScene` rather than overriding the field default of `description_component` (section 7 of [01_VerseLanguage/InheritanceAndOverride](../01_VerseLanguage/InheritanceAndOverride.md)).

### 7. Put the ownership check in one place (Partially verified (code reading); not observed in a live session)
- When sold-out display, purchase dialog, purchase handling, the inventory menu's owned display, and the restore on join all look at one and the same function ("is it unlocked?"), relationships (bonus: owning S counts as owning M; set: owning the set = owning all contents / owning all contents = owning the set too; the set itself is not equipped) took effect everywhere just by adding them to that function. Keep the relationships in `Items:[]entity` (writable by MCP) and make the traversal stop even if it is circular.
- We did not use Epic's `bundle_offer` (a bundle of several offers) because the documentation does not describe the behaviour for someone who already owns part of the contents, and sold the set as a single `entitlement_offer`.

### 8. Purchase screen icon, price and purchasability (v43.00 to v43.12)
- **The icon on the purchase screen (Offer) cannot be set from the editor.** The `Icon` of an `entitlement` is a default value on the Verse class, and since `entitlement` is passed as a type (`concrete_subtype`) it cannot be swapped at runtime. Put textures that Verse references in an asset module (such as `VerseAsset/Texture`). While the texture does not appear in the digest, do `BuildAll` (empty array) without changing Verse, confirm it appears in the digest, and then add the Verse. Partially verified (confirmed after a post-implementation build failure and restart).
- If you hold a display price in an `@editable`, it drifts from Epic's actual price. Treat the `Price` inside the Offer as the truth.
- **The V-Bucks balance cannot be read from Verse** (as of v43.12). Whether the player can afford it is judged by Epic's purchase screen. What the UI can implement is to always show the buy button for V-Bucks products and gray out only in-game currency products with "not enough". Partially verified.
- Set `ConsequentialToGameplay` to true for products that affect gameplay (such as obtaining gear with a multiplier) (a declaration). Giving a product a condition slot such as "cannot be purchased until the saved progress flag is set" lets you display a product in preparation without selling it.
- Pre-publish checks (banned words in names, translations for all languages) → [MonetizationGuidelineChecks](MonetizationGuidelineChecks.md).

### 9. For "buy once, keep forever" products, regrant from the purchase record every time (Partially verified (code reading))
- For `Consumable=false` products, grant them if they are not in the inventory on entry, on checking purchase status, and on leaving an area. Do not put them in save data; only the purchase record remains.
- A clue like "a player for whom it does not work has a specific item" means an account with a test purchase history (including purchases on an unpublished version). Items added with the MCP grant tool are not saved (they are not purchase records, so they disappear on the next entry).

## Anti-patterns
- Passing the base `entitlement` to the ownership check.
- Writing ownership of V-Bucks products into saves.
- Waiting synchronously on `BuyOffer` and blocking the handler / allowing spamming.

## Related
- [ApiVersionMigration](ApiVersionMigration.md)
- [MonetizationGuidelineChecks](MonetizationGuidelineChecks.md)
- [01_VerseLanguage/ApiBehaviorGotchas](../01_VerseLanguage/ApiBehaviorGotchas.md)
