# Notes on how classic devices behave (per device)

> Summary: what the settings mean and where you stumble when first using individual devices: beacon, conditional button, barrier, vote, conversation, stat creator, storm, progress-based mesh, nitro hoop, day sequence, hero device, and chest and ammo galleries.
> Applies to: UEFN v44.00 | Confidence: Unverified (names and types are digest declarations; panel items and behaviour, including unmarked ones, were not checked on v44.00)

## Problem / Background
- Some settings only make sense in combination, and some devices do nothing just by being placed. Descriptions alone do not tell you how to use them.

## Solution

### 1. Visibility and looks
- **Beacon** (`beacon_device`; Unverified): "Friendly Team" (whose object it is) and "Team Visibility" (who sees it) are separate settings. The defaults are neutral and everyone, so changing only one shows little difference. To show it only to team 1, combine Friendly Team = 1 with visibility = friendly. Per-player control uses `AddToShowList` / `RemoveFromShowList` (digest declaration); `Enable` / `Disable` affect everyone.
- **An object only one team sees and only that team collides with** (Unverified): restrict the look with the collectible object device's (`collectible_object_device`) visible team, and stack a barrier (`barrier_device`) for collision, adding the teams allowed through to its ignore list. With three or more teams, when settings cannot express it, add entries with `AddToIgnoreList(Agent)`. The ignore list does not affect projectiles (digest declaration).
- **Day sequence** (`day_sequence_device`; digest declaration): time (`DayNightCycleTime`, 0.0 to 24.0), fog, sun and so on can be changed from Verse. Values set from Verse affect everyone and revert to the Details panel values when the round ends. Decide the look at spawn in the Details panel and apply Verse changes in `OnBegin`. The time value is used only when `DayNightCycleMode` is `FixedTime` / `StartAtSpecifiedTime` / `LocalFixedTime`.
- **Changing a mesh by progress** (`progress_based_mesh_device`): drive it by writing `CurrentProgress`, or automatically with `ProgressState` and `ProgressRate` / `RegressRate` (digest declaration). A material parameter named `FillAmount` receives the progress as 0 to 1. A material slot number that does not exist on the mesh has no effect; use 0 if unsure and -1 if unused (Unverified).

### 2. Interaction and selection
- **Conditional button** (`conditional_button_device`): it can branch on held items, so it works for shops and deliveries. Set the required count with `SetItemCountRequired` and check with `HasAllItems[]` (digest declaration).
- **Item variant GUID** (Unverified): put the same GUID in an item spawner and a conditional button, and even among identical items only those from that spawner are accepted. Create it with "Create" in the setting's down arrow and paste it into the other.
- **Switch "Mutually Exclusive"** (Unverified): only one switch with the same number can be on at a time, so you do not have to wire signals that turn the others off.
- **Voting** (`vote_group_device` / `vote_option_device`): they only tally votes; there is no UI, sound or effect. Voting fails until you call `BeginVote()` (digest declaration). Only options with the same group ID are tallied. A tie for first is `VoteTiedEvent`, and per-option wins are `WinVoteEvent`.
- **Conversation** (`conversation_device`; Unverified): make a conversation bank in the Content Browser and assign it to the device. Start the graph at the Default Entry Point with a Speech node first. The default limit of simultaneous speakers is 1, so raise it on multiplayer islands. Receive Conversation Event node numbers in Verse with `OnConversationEvent` (agent and number) (digest declaration).

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Start a vote with a button and receive the winner or a tie
map_vote_device := class(creative_device):
    @editable
    StartButton:button_device = button_device{}

    @editable
    VoteGroup:vote_group_device = vote_group_device{}

    # Options that share the group's ID
    @editable
    ForestOption:vote_option_device = vote_option_device{}

    @editable
    DesertOption:vote_option_device = vote_option_device{}

    OnBegin<override>()<suspends>:void =
        StartSubscription := StartButton.InteractedWithEvent.Subscribe(OnStartPressed)
        ForestSubscription := ForestOption.WinVoteEvent.Subscribe(OnForestWin)
        DesertSubscription := DesertOption.WinVoteEvent.Subscribe(OnDesertWin)
        TieSubscription := VoteGroup.VoteTiedEvent.Subscribe(OnTied)
        defer:
            StartSubscription.Cancel()
            ForestSubscription.Cancel()
            DesertSubscription.Cancel()
            TieSubscription.Cancel()
        Sleep(Inf)

    OnStartPressed(Agent:agent):void =
        # Voting fails until BeginVote() is called
        VoteGroup.BeginVote()

    OnForestWin(MaybeAgent:?agent):void =
        Print("Forest wins")

    OnDesertWin(MaybeAgent:?agent):void =
        Print("Desert wins")

    OnTied():void =
        Print("Tie. Vote again")
```

A vote group accepts votes only after `BeginVote()`. A win arrives on the option's `WinVoteEvent`, a tie on the group's `VoteTiedEvent`. Add your own screens and effects in these handlers.

### 3. Numbers and progression
- **Stat creator** (`stat_creator_device`): below the maximum level, reaching the maximum value raises the level by 1 and resets the value to 0 (digest declaration). The point multiplier is how much the next level's maximum is multiplied by (2.0 doubles it). The counter shows "current / compare value" by default (Unverified).
- **Save point "Save Checkpoint"**: when on, loading data moves the player to the last checkpoint. If the restore position matters, rejoin in a live session and check (Unverified).

### 4. Areas and physics
- **Moving the storm center**: for multiple storms use `basic_storm_controller_device`. `TeleportTo` alone does not move the center of an active storm, so recreate it: `TeleportTo` → `DestroyStorm()` → `GenerateStorm()` (Unverified).
- **Nitro hoop** (Unverified): the Advanced strength accepts negative values, and splitting by entry direction makes a one-way hoop. Moving it with the phone tool during a session resets the value to default, so recheck it.
- **Carryable items** (`carryable_spawner_device`): `ExplodeEvent` returns (the person who detonated or last held it, the array of affected agents) (digest declaration). Get the landing place inside the event from `CarryableObjectTransform` (`?transform`). It is false when the object is not in the world, so always check (whether it still holds a value at the moment of explosion is Unverified).

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/SpatialMath }

# Recreate the storm centred on whoever pressed the button
storm_recenter_device := class(creative_device):
    @editable
    Storm:basic_storm_controller_device = basic_storm_controller_device{}

    @editable
    MoveButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        MoveSubscription := MoveButton.InteractedWithEvent.Subscribe(OnMovePressed)
        defer:
            MoveSubscription.Cancel()
        Sleep(Inf)

    OnMovePressed(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            Recenter(Character.GetTransform().Translation)

    # TeleportTo alone does not move a running storm, so regenerate it
    Recenter(Center:vector3):void =
        if (Storm.TeleportTo[Center, IdentityRotation()]):
            Storm.DestroyStorm()
            Storm.GenerateStorm()
```

This turns the recreate steps in section 4 into one function. Only when `TeleportTo` succeeds does it call `DestroyStorm()` and then `GenerateStorm()`. Because it uses `GenerateStorm`, set *Generate Storm On Game Start* to No on the device.

### 5. Hero device (official documentation, checked 2026-12-17)
- **Works only on Star Wars islands** (as of v44.10). It transforms a player into a specific character and gives fixed gear plus health, shield and movement modifiers.
- The gear is fixed, cannot be tuned and cannot be dropped. **Only one player at a time can be transformed into the same character** (devices for different characters can be used at once). Everyone has infinite stamina and shields regenerate 10 every 5 seconds.
- Replacement is controlled by `Replace Existing Transformation` (never / always / only if lower priority / only if equal or lower) and `Transformation Priority` (higher wins). Tune health, shields and movement speed with the `*Scaler` values (0.0 to 10.0, 1.0 is 100%). Filter by team and class, optionally inverted.
- The Disguise device changes only the look. The official example first unifies everyone's look with Disguise, then turns only the chosen players into heroes.
- Available characters: Darth Vader / The Mandalorian / Rey Skywalker / Chewbacca / Emperor Palpatine / Leia Organa.

### 6. Chest and ammo galleries (official documentation, checked 2026-12-17)
- Selecting the gallery places the various chests together. After placing, **the contents of the same chest are random every time** (duplicating does not give identical contents). Keep what you need and delete the rest. With the phone tool, duplicate by left-click drag, move by right-click drag, delete with X.
- Typical contents: Ammo Case (ammo, Med Kit, shields), Big Ammo Case (resources, ammo, shields, bandages, random-rarity weapons), Cooler and Produce Box (food), Elemental Chest (high-rank weapons and consumables), God Power Faction (Olympus or Underworld weapons and healing; the look is decided 50/50 on placement, contents are the same), Heist Bag (uncommon/rare weapon, two items, heist tools), Wooden Chest (resources, bandages, grenades, small shields, uncommon weapon), Treasure Chest (resources, launch pad, shields, legendary/epic weapon), Oathbound Chest (resources, unique weapon, healing, throwables).
- **Only the Hero Chest** can be assigned a rank level, with a custom message telling whether it can be opened and a beacon marking its location.
- Drop inventory items by opening it with Tab and right-click dragging or pressing X. Dropped items stay on the ground and do not disappear. Leaving the island boundary removes all inventory items. Star Wars chests behave the same, only the look differs ([BrandIslands](BrandIslands.md)).

## Anti-patterns
- Changing only the beacon's Team Visibility while leaving Friendly Team neutral.
- Assuming that moving a storm device also moved the current storm's center.

## Related
- [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md) (settings that do not take effect, side effects of writes)
- [DeviceEventBindingPatterns](DeviceEventBindingPatterns.md) (wiring signals)
- Official documentation (checked 2026-12-17): [Hero device](https://dev.epicgames.com/documentation/fortnite/using-hero-devices-in-fortnite), [Chest and ammo gallery devices](https://dev.epicgames.com/documentation/fortnite/using-chest-and-ammo-gallery-devices-in-fortnite-creative)
