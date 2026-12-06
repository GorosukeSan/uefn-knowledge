# Save data operations (when to read, write and restore)

> Summary: How to initialize and restore persistent data on join, when to write, what is lost on leave, and how to handle schema changes. For Verse type constraints and how to write weak_map itself, see [01_VerseLanguage/WeakMapScopes](../01_VerseLanguage/WeakMapScopes.md) and related pages.
> Applies to: UEFN v43.00 | Confidence: Partially verified

## Problem / Background
- Reading or writing the save keyed by a player who has left causes a runtime error. You cannot write to the save after leaving.
- Right after joining the inventory is empty, so if periodic saving runs before restoring, it overwrites the save with an "empty inventory".
- In a design where the join notification is re-sent to existing players at round start, initialization and granting run twice.
- Deleting a persistable field or deleting an enum value breaks existing saves.

## Solution

### 1. Have one entry point and check activeness inside it
- Touch the save only through two `<decides><transacts>` functions, "get" and "write", and check `Player.IsActive[]` at the top. This forces the caller to decide how to handle failure.
- Public convenience functions (such as getting a coin count) decide the failure value (0 / false / empty / a failure enum) inside.
- Save the default only when unregistered, and never overwrite an existing record.
- Check `Player.IsActive[]` on every access. Do it at both the get and the write entry every time, and do not skip it on the assumption that the caller already checked.
- A module-scope `weak_map(player, …)` (a persistent var) cannot be deleted after publishing and cannot change type (add only; Official docs). `SaveData` in the sample below is one of them.

#### Getting and adding (type-checked, v44.00)
The caller adds the reward from a button press (standing in for, say, a purchase completing). To only read, use `GetCoins`; to add, use `AddCoins`.
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

player_save<public> := class<final><persistable>:
    DataVersion<public>:int = 1
    Coins<public>:int = 0

# After publishing, never delete this variable or change its name or type (add only). It counts toward the limit of 6 persistent vars
var SaveData:weak_map(player, player_save) = map{}

# Entry 1: get. Fails if the player has left
GetSave<public>(Player:player)<decides><transacts>:player_save =
    Player.IsActive[]
    SaveData[Player]

# Public convenience function: decides the failure value (0) inside
GetCoins<public>(Player:player):int =
    if (Save := GetSave[Player]):
        Save.Coins
    else:
        0

# Entry 2: write. Start from the default if unregistered, and copy every field when writing
AddCoins<public>(Player:player, Amount:int)<decides><transacts>:void =
    Player.IsActive[]
    Old := if (Existing := SaveData[Player]) then Existing else player_save{}
    set SaveData[Player] = player_save{DataVersion := Old.DataVersion, Coins := Old.Coins + Amount}

# Caller: add the reward when a button (standing in for, say, a purchase completing) is pressed. Decide here what to do on failure (player has left)
reward_component<public> := class<final_super>(component):
    @editable var RewardButton<public>:?button_device = false

    var ButtonSubscription:?cancelable = false

    OnSimulate<override>()<suspends>:void =
        if (Button := RewardButton?):
            set ButtonSubscription = option{Button.InteractedWithEvent.Subscribe(OnPressed)}

    OnEndSimulation<override>():void =
        if (Subscription := ButtonSubscription?):
            Subscription.Cancel()
        set ButtonSubscription = false
        (super:)OnEndSimulation()

    OnPressed(Agent:agent):void =
        if (Player := player[Agent]):
            GiveReward(Player)

    GiveReward(Player:player):void =
        if (AddCoins[Player, 10]):
            Print("Saved the reward (total {GetCoins(Player)})")
        else:
            Print("Did not save because the player has left")
```

#### Save only the default (only when unregistered)
Use this when you must not overwrite an existing record (for example, initialization on join). `EnsureSave` is only for initialization on join, and checks `IsActive` first just like the write entry (it is not a new write entry).
```verse
# fragment: continues the sample above (add it to the same file). SaveData is defined above
# Save the default only when unregistered. Never overwrite an existing record
EnsureSave<public>(Player:player)<decides><transacts>:void =
    Player.IsActive[]
    if (not SaveData[Player]):
        set SaveData[Player] = player_save{}
```

### 2. Initialize on join through two paths
- Initialize both in "the scan of existing players at start" and in "the late-join event" (→ [PlayerJoinAndRoundLifecycle](PlayerJoinAndRoundLifecycle.md)). Make it idempotent to prevent double initialization.

### 3. Do not save until restoration finishes (restore guard plus generation number)
- Stop periodic saving from join until restoration (re-granting items, etc.) finishes.
- If the same player's next entry or exit arrives during restoration, advance a per-player serial number, and let the old restoration abort if the serial has changed. On a leave, also lower `Restoring` (`OnPlayerRemoved` in the sample).
- Unverified: this restore guard is only a design and has not been checked in a live session.

A complete sample (type-checked, v44.00). `Restoring` and the serial are runtime state that is not saved, so keep them in component `var`s rather than a `weak_map(player, …)` persistent var.

```verse
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Restore guard. Restoring and Serials are runtime state that is not saved, so keep them in component vars
# (do not add a module-scope weak_map)
restore_guard_component<public> := class<final_super>(component):
    var Restoring:[player]logic = map{}
    var Serials:[player]int = map{}
    var JoinCancelables:[]cancelable = array{}

    # Who calls it: OnSimulate subscribes to joins and leaves, runs existing players through Restore, then enters the periodic-save loop
    OnSimulate<override>()<suspends>:void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set JoinCancelables = array{Playspace.PlayerAddedEvent().Subscribe(OnPlayerAdded), Playspace.PlayerRemovedEvent().Subscribe(OnPlayerRemoved)}
            for (Player : Playspace.GetPlayers()):
                OnPlayerAdded(Player)
            SaveLoop(Playspace)

    OnEndSimulation<override>():void =
        for (C : JoinCancelables):
            C.Cancel()
        set JoinCancelables = array{}
        (super:)OnEndSimulation()

    OnPlayerAdded(Player:player):void =
        spawn{ Restore(Player) }

    # Leave: advance the serial so the restoration in progress is invalidated, and lower Restoring (leave no stale flag)
    OnPlayerRemoved(Player:player):void =
        if (NextSerial[Player], set Restoring[Player] = false) {}

    # +1 the serial on every entry or exit. A map set can fail, so put it inside an if condition
    NextSerial(Player:player)<decides><transacts>:int =
        Old := if (Existing := Serials[Player]) then Existing else 0
        Serial := Old + 1
        set Serials[Player] = Serial
        Serial

    IsRestoring(Player:player)<transacts>:logic =
        if (Value := Restoring[Player]) then Value else false

    # Restore: stop saving until it finishes. If the same player's next entry or exit arrives meanwhile, the serial changes and the old restoration does nothing
    Restore(Player:player)<suspends>:void =
        if (Serial := NextSerial[Player], set Restoring[Player] = true):
            GrantSavedItems(Player)
            if (CurrentSerial := Serials[Player], CurrentSerial = Serial):
                if (set Restoring[Player] = false) {}   # periodic saving is allowed from here

    GrantSavedItems(Player:player)<suspends>:void =
        Sleep(0.1)   # re-grant the items from the save here

    # Periodic save: skip players being restored
    SaveLoop(Playspace:fort_playspace)<suspends>:void =
        loop:
            Sleep(2.0)
            for (Player : Playspace.GetPlayers()):
                if (IsRestoring(Player) = false, Player.IsActive[]):
                    Print("save")   # call the save entry (AddCoins, etc.) here
```

### 4. When to write, and what range is lost
- With periodic saving (for example every 2 seconds), design on the assumption that changes between the last save and leaving are lost. Write important changes (purchases, rewards) on the spot.
  - Example (Partially verified (v43.10, code review and an MCP read-back check; an actual V-Bucks purchase was not observed)): an item handed out by a store feature vanished if the player left the island while it waited for periodic saving. A V-Bucks consumable is already consumed at purchase time, so only the money is lost. Gather the grant paths (single, set, pending, coins) into one function and **save right on the spot after handing out**.
  - A design that puts a timeout on the restore wait and, after the timeout, stops saving for the whole session is dangerous (every later purchase is lost). Keep waiting until restoration finishes.
  - A read-only MCP tool that compares the inventory with the save contents lets you check for missed saves automatically.
- Write related values together in one update (for example put coin spending and unlocking in the same update). Do not create a state where only one succeeds. Even if a later step (such as auto-equip) fails, do not cancel the purchase; return the result as an enum (purchased / already owned / insufficient balance / save failed / purchased but equip failed ...) and show the reason in the UI.

### 5. What not to write to the save
- Treat Epic's entitlement as the source of truth for ownership of things bought with V-Bucks, and do not write it to the save (→ [EntitlementsAndOffers](EntitlementsAndOffers.md)).
- Put in-session shared state and change-notification events in `weak_map(session, …)`. UI and analytics can subscribe to those events without depending on the save process.
- If you hold an in-game currency with the save as the source of truth and sync it with the Fortnite item count, run both directions, Verse to Fortnite (setting the granted amount) and Fortnite to Verse (detecting changes), and decide which is authoritative.

### 6. Rules for schema changes
- Adding a field with a default lets existing saves still be read as is. If you use a constructor that copies all fields, always add a copy of the new field (if you forget, it returns to the default every time).
- Deleting a field or changing its type makes existing saves unreadable. Do not do it after publishing. Keep a `DataVersion` with a default for future migration (make the default a literal. Writing a constant from the same module caused a Linker cycle error).
- Make ID enums `<open><persistable>` so values can be added later, and handle retired values with a "disabled list" instead of deleting them. A closed persistable enum cannot gain values after publishing. Finish spelling corrections before publishing.
- Entities and prefabs cannot go into the save, so save a string ID and look it up from an ID-to-prefab table on restore.

### 7. When you need a stable player ID
- Verse cannot get a player's stable ID (as of v43.00). There is an example of generating a random string on first join, saving it, and using it for an allow-list of developer features and the like (it is not a mechanism resistant to impersonation).

### 8. Pre-publish save check (Partially verified (v43.10; code review))
You cannot change the save's shape after publishing, so check the following before publishing.
- Never delete the save variable itself (the module-scope `weak_map(player, …)`) after publishing, and never change its name or type. Add only (Official docs; it counts toward the limit of 6).
- The save is one class (one `weak_map(player, …)` variable; leave headroom under the limit of 6).
- Every field has a default and can be widened just by adding. A struct cannot gain fields after publishing, so do not use one for anything that is expected to grow. The same goes for an enum that cannot gain values (6).
- For things that keep growing in kind (owned cosmetics, best score per mode, etc.), use string keys and treat unknown keys as "absent".
- Keep a `DataVersion` (6).
- Narrow the read/write entries to two (get and write), and copy every field before writing (1, 6). `EnsureSave` is only for initialization on join and checks `IsActive` in the same way.
- After publishing, do not delete, rename or change the type of fields, or change key strings.
- Carrying data over after re-entering cannot be checked in an editing session, so check it on a private version.

## Anti-patterns
- Writing `IsActive` at each caller (it gets missed).
- Starting periodic saving right after joining.
- Deleting or renaming a persistable field after publishing.

## Changes in v43
- Persistent vars (a module-scope `weak_map(player, class)`) are **limited to 6 across the whole project**. Exceeding it gives 3502 `Only 6 persistent vars allowed` at build time. Putting 4 each in separate modules counts as 8, so it is not per module. A weak_map of a non-class value (such as int) is limited to 3 (3502, with a message urging you to use a class). Build-verified (v43.00). Up to v42 the release notes said "4 per module", and the v43 note "4 to 6 per module" reads as per-module, but measurement showed 6 across the whole project.
- Consequence: bundle the save into one persistable class and extend it by adding fields. Splitting modules does not raise the limit, so do not "split to avoid the limit". If you are near the limit, consider consolidating (same policy as item 5 of [01_VerseLanguage/WeakMapScopes](../01_VerseLanguage/WeakMapScopes.md)).

## Related
- [PlayerJoinAndRoundLifecycle](PlayerJoinAndRoundLifecycle.md)
- [PlayerLeaveCleanup](PlayerLeaveCleanup.md)
- [EntitlementsAndOffers](EntitlementsAndOffers.md)
- [01_VerseLanguage/WeakMapScopes](../01_VerseLanguage/WeakMapScopes.md)
