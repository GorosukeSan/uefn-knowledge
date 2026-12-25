# In-island transactions (entitlement / entitlement_offer)

> Summary: Defining V-Bucks products, purchasing, checking ownership and restoring it on join, and checklist items. Use it when selling paid items in an island, or when creating quests and rewards with the v43 Progression API. Symptoms such as `GetPurchasedEntitlements` never returning, `BuyOffer` never returning, or quests that cannot be written because of 3600 / 3506 / 3509 are covered here too.
> Applies to: UEFN v43.00

## Problem / Background
- The digest says that passing the base `entitlement` to `GetPurchasedEntitlements` never returns.
- `BuyOffer` does not return until the purchase screen closes (suspends).
- Right after joining, the ownership check takes a few seconds, and an equipment restore that ran before it does not know about ownership.
- A separate constant for the price shown on screen drifts from the actual price. Cast the offer's `Price` with `price_vbucks[Item.Price]` and read it with `GetPriceVBucks` (section 8).
- Purchases in edit sessions and private playtests are trial runs. According to the official documentation, no V-Bucks are deducted and the purchased entitlements are removed when the session ends.
- If you copy and paste an Offer and leave `EntitlementType` pointing at another product, buying grants the other product and ownership checks go wrong.

## Solution

### 1. Definition: one module per product, in two layers of info and definition
- Put the `<localizes>` name, description, short description and icon in an info module, and the entitlement and offer classes in a definition module. One module per product avoids name collisions.
- Both the entitlement subclass and the offer subclass are `<concrete>`. Non-consumables use `Consumable=false` and `MaxCount=1`. Consumables use `Consumable=true` and a limit.
- Products that give a gameplay advantage get `ConsequentialToGameplay=true`.
- An offer is given the type (`concrete_subtype`), not an entitlement value, so you cannot change `MaxCount` or `Consumable` at runtime and sell it. Split the entitlement type per condition.
- Declare `PaidRandomItem` true for products with random contents and `PaidArea` true for paid areas (both are fields of `entitlement`). They affect sales restrictions by age and country, so do not leave them at the default.

```verse
# ItemInfo is another module that holds the name, description and icon (the icon texture is referenced from an asset module)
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
- The return value of `BuyOffer` is a `logic`, true when the purchase was made.
- Free grants use `GrantEntitlement` and consumption uses `ConsumeEntitlement`. Both are suspends, so spawn them from handlers.

### 3. Ownership check and restore: check on join + watch for changes
- The source of truth for ownership is Epic's side. Do not write it to saves; hold it as "unlocked only for this session" and discard it on leave.
- At round start and on mid-game join, spawn one task per player × concrete Entitlement type and check with `GetPurchasedEntitlements(Player, Type)`. The return value is an array, and the owned count is judged by the second element of the tuple, as in `Result[0](1) > 0`.
- Do the check **only once on join**. If every watcher spawned per type redoes the check of all types each time, it becomes E² calls of `GetPurchasedEntitlements` per player for E types. Instead of one call per type, you can also create an intermediate abstract class common to the product types (`class<abstract>(entitlement)`) and pass it. The digest says `GetPurchasedEntitlements` includes entitlements of derived types, and the second parameter is `subtype(entitlement)`, so an abstract class is accepted.
- Watch for changes with a loop of `GetEntitlementsChangedEvent(Player, Type).Await()`. Start waiting before you run the check, because a change during the check would otherwise be missed ([example](../../verse-api/UnrealEngine/entitlement_change/README.md)). (This also reflects purchases made outside the island or in another session.) The second value returned by `Await()` is an array of changes; unlock if an element's `Quantity > 0`. End the loop by racing it against the player's leave event.
- After the ownership check completes, run the equipment restore once more (the restore right after joining runs before the check).
- Prepare for refunds and revocations. If watching for changes only "unlocks on `Quantity > 0`", nothing re-locks when `Quantity` becomes 0.
- Add "revoke the unlock when `Quantity <= 0`" and test it in an editing session or private playtest with the debug command **Force Remove Entitlements**.

### 4. Checklist items
- Mechanically check that Offers and Entitlements correspond one to one (for example, grep that the module name of the offer matches the module name of its `EntitlementType`).
- `/Fortnite.com/Marketplace` is deprecated (warning 2009). Use `/UnrealEngine.com/Marketplace` ([API migration when updating UEFN versions](ApiVersionMigration.md)). In the v43.00 digest, the whole `/Fortnite.com/Marketplace` module is a `@deprecated` alias of `/UnrealEngine.com/Marketplace` (17 entries including `ConsumeEntitlement`).
- **Before building your own interaction that sells an offer, check whether the standard `offer_interactable_component` (`/UnrealEngine.com/Marketplace`, a subclass of `interactable_component`; `@editable var Offer:offer`) is enough**. The standard side handles the already-purchased check and showing the purchase UI.

### 5. Quests (the v43 Progression API) and rewards
- The Progression API was redesigned in v43.00 (`/Verse.org/Progression`, `/UnrealEngine.com/Progression`, `/Fortnite.com/Progression`, `@available {MinUploadedAtFNVersion := 4300}`). The v42 way of writing is a compile error (section 2 of [API migration when updating UEFN versions](ApiVersionMigration.md)).
- Structure:
  - `quest` is a subclass of `objective`. `basic_quest` is `quest` + `has_objective` + `has_quest_rewards`; it completes automatically when its `Objective` completes, and grants `Rewards` only when it ended successfully.
  - A quest always belongs to exactly one `quest_collection` (specify `Collection` in the archetype; without it you get 3600). To show it on Fortnite's quest screen, put it in a `fort_quest_collection`.
  - `basic_quest` itself has no `Name` / `Description` / `ShortDescription` / `Icon`. Implement `has_quest_presentation` (`has_icon` + `has_description`) to give the display information.
  - Rewards are subclasses of `quest_reward` (`entitlement_quest_reward` is one). Change rewards with `SetRewards(...)` (`set Quest.Rewards` gives 3509).
  - `Join` / `Abandon` / `Activate` / `Complete` return a result, not `<decides>`. Check with `GetSuccess[]` / `GetError[]`.

#### Behaviour confirmed in a live session
- **Joining**: `Join` on a quest placed in a `fort_quest_collection{}` with `agent_quest_participant{Agent := Player}` and `quest_participant_info{}` succeeds and `OnJoin` is called. The default of `quest_participant_info{}` is Contribute / Observe / Receive all true.
- **Progress**: `progress_objective` completes automatically when Progress reaches `RequiredProgress` or more. It completes with `SetProgress` even if not Activated (boundary caveat → 7d of [01_VerseLanguage/ApiBehaviorGotchas](../01_VerseLanguage/ApiBehaviorGotchas.md)).
- **Completion and rewards**: when the objective completes, the `basic_quest` also becomes Complete and `quest_reward.OnGrant` is called automatically (on v43.00, with your own subclass of `quest_reward` and one participant, one Membership arrived). You do not need to call `GrantRewards` yourself.
- **Abandon**: `Abandon` returns ok and `OnAbandon` is called. The quest itself stays Active (it continues for the other participants).
- **Objective state**: a second `Activate` is err. `Complete` is ok even the second time and `OnComplete` is called again (not idempotent). `Complete` also works on an objective that was not Activated. `CompleteEvent` arrives.
- **Presentation**: once you implement `has_quest_presentation`, you must initialize `ShowNotification` / `AllowFavorite` / `Categories` and `Icon` / `Name` / `Description` / `ShortDescription` in the archetype (without them you get 3600). `SetShowNotification` / `SetAllowFavorite` work (create with false then set true, and the read-back is true). Subclasses of `quest_reward` also need `Icon` / `Name` / `Description` / `ShortDescription` initialized.

A function that creates a quest and makes a player join it (type-checked, v44.10). For `Participant`, pass the one `agent_quest_participant{Agent := Player}` you created for that person. The caller receives the returned `progress_objective` and advances it with `SetProgress`.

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

# Create one Participant per person and reuse it
StartCollectQuest(Participant:quest_participant, Collection:quest_collection, Icon:texture):progress_objective =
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
    Joined := Quest.Join(Participant, quest_participant_info{})
    if (Joined.GetSuccess[]):
        Quest.Activate()
    else:
        Print("Join failed")
    Goal   # advance progress with Goal.SetProgress(...). When it reaches 5 the quest completes and the reward is granted
```
- `Complete` is not idempotent, so before calling it yourself, check that `State` is not already Complete. A custom objective that grants rewards in `OnComplete` will grant them twice.
- To wait for completion use `Quest.CompleteEvent` or the collection's `CompleteEvent`. The structure `race { progress update / completion event.Await() }` works as is.

#### From the official docs
- **States and transitions**: a quest has three states, Inactive / Active / Complete. A completed quest stays that way and refuses new participants. An objective can go from Complete back to Active (when `SetProgress` lowers a `progress_objective` below the target). Calling `Activate` on a completed objective is an error and it stays Complete (v44.00). A quest completes only once, but an objective may report completion several times.
- **Completion order**: `CanComplete` is checked → `State` becomes Complete → `OnComplete`. `CompleteEvent` arrives after the code that called `Complete` has finished (on commit). You can override `CanComplete` but not bypass it. If you override `OnComplete` without calling `(super:)OnComplete(Reason)`, the quest does not complete.
- **There is no failed state**: only the completion reason (`succeed_objective_reason` or `fail_objective_reason`) separates win from loss. `basic_quest` grants rewards only for the success reason. Failure applies to all participants (for per-person failure make a quest per person). `State` does not tell you whether it was lost, so save the reason at `CompleteEvent`. To retry, create a new quest.
- **Rewards**: granted once, when completed successfully. Only memberships with `Info.Receive` true are targets. The quest's `CanReceive(Membership, Reward)` can exclude per reward. A participant who abandons inside `OnComplete` does not receive it. A failing reward (runtime error or error result) only logs a warning and does not cancel completion.
- **Do not put calls that cannot roll back in `OnGrant`**: `OnGrant` is `<transacts>`, so it cannot call irreversible functions such as `item_granter_device.GrantItem`. Subscribe to the reward class's `GrantEvent` and give it in the handler (leave `OnGrant` empty).
- **Abandoning**: allowed both in progress and after completion. `CanAbandon` returns a result, so you can attach a reason to a refusal. Write cleanup in one place, `AbandonEvent` (voluntary abandoning and removal from code go the same way). With an objective implementing `has_objective_contributors`, also call `RemoveContributor(Agent)` yourself. According to the digest, `OnAbandon` of `basic_quest` withdraws the contributor, but a call for someone who has no entry does nothing, so calling it is safe either way.
- **Participants**: one `quest_participant` per person (reuse it during the session). If you make two participants for the same agent, the second is refused. Changing `Contribute` in `quest_participant_info` later with `SetContribute` turns an observer into a contributor without rejoining. `Observe` is whether it shows on the quest screen.
- **Progress models**: four kinds, Personal (one per person, per-person progress), Assisted (one per person, anyone's action spreads to all participants), Shared (one for everyone; session only and cannot be saved per person) and Co-op (one per person, behind the scenes with `Contribute := true, Observe := false, Receive := false`). Make per-person ones by creating a quest per person. Progress lives on the quest (objective) instance, not on the participant.
- **Saving**: quest progress is not saved automatically. Build the saving yourself ([Save data operations](SaveDataOperations.md)).
- **Notifications**: implementing `has_quest_presentation` shows a notification every time progress or state changes. Setting `ShowNotification` to false suppresses it, but the value is not read until the quest screen's next update, so set the final value before the call that changes progress. A quest cannot change its own flag on completion, so the side advancing progress manages it by computing `NewProgress >= RequiredProgress` first.
- **Nesting**: `SetObjective(InObjective)` can put another quest in a quest's objective (build a form where completing A advances B yourself). `basic_quest` has only one objective. A quest can belong to only one `quest_collection`, but you can make any number of collections.

### 6. Decide ownership of "buy once, keep forever" items by entitlement
- Decide ownership by the presence of an entitlement, not by saves. On join and at moments when the item is removed (such as leaving an area), "if owned and not in hand, give one".
- When making it by duplicating the prefab of an existing consumable version, always give the item a different ID (with the same ID, count saving collides with the consumable version). It does not decrease with use, so lengthen the use interval to prevent spamming.
- For a subclass that changes the display name, set it in `OnAddedToScene` rather than overriding the field default of `description_component` (section 7 of [01_VerseLanguage/InheritanceAndOverride](../01_VerseLanguage/InheritanceAndOverride.md)).

### 7. Put the ownership check in one place
- Have the sold-out display, purchase dialog, purchase handling, the inventory menu's owned display and the restore on join all look at one and the same function ("is it unlocked?"). Relationships such as bonuses and sets then take effect everywhere just by adding them to that function. Keep the relationships in `Items:[]entity` (writable by MCP) and make the traversal stop even if it is circular.
- The documentation for Epic's `bundle_offer` (a bundle of several offers) does not describe the behaviour for someone who already owns part of the contents.

### 8. Purchase screen icon, price and purchasability (v43.00 to v43.12)
- **The icon on the purchase screen (Offer) cannot be set from the editor.** The `Icon` of an `entitlement` is a default value on the Verse class, and since `entitlement` is passed as a type (`concrete_subtype`) it cannot be swapped at runtime. Put textures that Verse references in an asset module (such as `VerseAsset/Texture`). While the texture does not appear in the digest, do `BuildAll` (empty array) without changing Verse, confirm it appears in the digest, and then add the Verse.
- If you hold a display price in an `@editable`, it drifts from Epic's actual price. Treat the `Price` inside the Offer as the truth: cast it with `price_vbucks[Item.Price]` and show the amount read with `GetPriceVBucks` (example in section 5 of [Gotchas in the behaviour of APIs called from Verse](../01_VerseLanguage/ApiBehaviorGotchas.md)).
- **The V-Bucks balance cannot be read from Verse** (as of v43.12). Whether the player can afford it is judged by Epic's purchase screen. What the UI can implement is to always show the buy button for V-Bucks products and gray out only in-game currency products with "not enough".
- Set `ConsequentialToGameplay` to true for products that affect gameplay (such as obtaining gear with a multiplier) (a declaration). Giving a product a condition slot such as "cannot be purchased until the saved progress flag is set" lets you display a product in preparation without selling it.
- Pre-publish checks (banned words in names, translations for all languages) → [Checking in-island purchases against the guidelines, and when localization blocks publishing](MonetizationGuidelineChecks.md).

### 9. For "buy once, keep forever" products, regrant from the purchase record every time
- For `Consumable=false` products, grant them if they are not in the inventory on entry, on checking purchase status, and on leaving an area. Do not put them in save data; only the purchase record remains.
- Items added with the MCP grant tool are not saved (they are not purchase records, so they disappear on the next entry).

## Anti-patterns
- Passing the base `entitlement` to the ownership check.
- Writing ownership of V-Bucks products into saves.
- Waiting synchronously on `BuyOffer` and blocking the handler / allowing spamming.

## Related
- [API migration when updating UEFN versions](ApiVersionMigration.md)
- [Checking in-island purchases against the guidelines, and when localization blocks publishing](MonetizationGuidelineChecks.md)
- [01_VerseLanguage/ApiBehaviorGotchas](../01_VerseLanguage/ApiBehaviorGotchas.md)
