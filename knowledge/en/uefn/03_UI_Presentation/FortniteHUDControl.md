# Controlling the Standard Fortnite HUD (fort_hud_controller)

> Summary: Rules for hiding the standard Fortnite HUD (health, hotbar, minimap and so on) in feature A, feature B and the like, and restoring it afterward. Use `fort_hud_controller` from `fort_playspace.GetHUDController()` and only the per-player `ShowElementsForPlayer` / `HideElementsForPlayer` / `ResetElementsForPlayer`. When several features touch it at once they cancel each other out, so design ownership as "restore only the players you hid".
> Applies to: UEFN v43.00 | Confidence: Partially verified (live-session records; versions are noted per item)

## Problem / Background
- The standard HUD is controlled through `fort_hud_controller`, returned by `fort_playspace.GetHUDController()` (`player_ui.HideHUDElements` and similar are deprecated and affect everyone).
- If a receiver of a HUD controller's global reset or of a broadcast event (respawn, forced teleport, round end) **restores the HUD of all targeted players**, it also cancels the hiding of unrelated players hidden elsewhere.
- The "all" identifiers include elements you want to keep (hotbar, interact prompt).
- If several features each Reset, the HUD comes back unintentionally.

## Solution

### 1. Use only per-player Show / Hide / Reset
- Do not touch the island-wide HUD settings (`ShowElements` / `HideElements` / `ResetElementVisibility`); use only `ShowElementsForPlayer` / `HideElementsForPlayer` / `ResetElementsForPlayer`. Per-player rules take priority over global rules and are not cleared by a global reset.
- Make HUD control a thin action: send Hide at setup and Reset at cleanup. If the target element array is empty, do nothing (the safe side).
- When hiding only once at game start, in some sessions the minimap, health and inventory stayed visible (it seems the timing made it ineffective). Hiding again at the start of every round kept them hidden even in a new session (Partially verified (v43.10, live session)).

### 2. Restore only "the players you hid"
- Have your own component that controls the HUD record "the players whose display I switched", and on a global reset restore only those (give it a "restore only players I hid" option).
- For UI with clear open/close (such as a menu screen), do not leave it to a resident component that receives global broadcasts; call the HUD controller directly on open and close.

```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }

hud_hider := class:
    Playspace:fort_playspace
    Elements:[]hud_element_identifier
    var Controlled:[player]logic = map{}

    HideFor(Player:player):void =
        if (Elements.Length > 0):
            Playspace.GetHUDController().HideElementsForPlayer(Player, Elements)
            if (set Controlled[Player] = true) {}

    ResetControlled():void =
        for (Player -> Flag : Controlled):
            Playspace.GetHUDController().ResetElementsForPlayer(Player, Elements)
        set Controlled = map{}

# Where it lives: a device placed once in the level. One button hides; another restores "only the players it hid"
hud_demo_device<public> := class(creative_device):
    @editable
    HideButton:button_device = button_device{}
    @editable
    ResetButton:button_device = button_device{}
    var Hider:?hud_hider = false

    OnBegin<override>()<suspends>:void =
        set Hider = option{hud_hider{Playspace := GetPlayspace(), Elements := array{creative_hud_identifier_minimap{}, creative_hud_identifier_health{}}}}
        HideSubscription := HideButton.InteractedWithEvent.Subscribe(OnHide)
        ResetSubscription := ResetButton.InteractedWithEvent.Subscribe(OnReset)
        defer:
            HideSubscription.Cancel()
            ResetSubscription.Cancel()
        Sleep(Inf)

    OnHide(Agent:agent):void =
        if (Player := player[Agent], H := Hider?):
            H.HideFor(Player)

    OnReset(Agent:agent):void =
        if (H := Hider?):
            H.ResetControlled()
```
(type-checked, v44.00)
- `GetHUDController` / `HideElementsForPlayer(Player, HUDElements)` / `ResetElementsForPlayer(Player, HUDElements)` were confirmed in the digest declarations. Get `fort_playspace` with `GetPlayspace()` on a device or similar.

### 3. List elements individually
- Hiding with `creative_hud_identifier_all` also removes the interact prompt (`creative_hud_identifier_interaction_prompts`).
- `player_hud_identifier_all` includes the hotbar. It is unknown which wins for "hide everything but show the hotbar", so hide every element except the hotbar (`creative_hud_identifier_player_inventory`) one by one.
- If the elements to hide are converted from a group of `@editable` logic values (checkboxes) into a `hud_element_identifier` array, they can be chosen in the level.
- Identifiers with spelling variants exist in **both** forms in the digest (`creative_hud_identifier_shileds` and `creative_hud_identifier_shields`, `creative_hud_identifier_mimimap` and `creative_hud_identifier_minimap`; Verified (v43.00: digest and a live session)). Hiding worked with the correct spellings (`shields` / `minimap`) alone (Partially verified (v43.00, live session)). Do not use the misspelled ones; treat them as kept for compatibility.
- A standard set for guidance (Partially verified (v43.00, live session)): health (`health` / `health_numbers` / `shields` / `shield_numbers`), minimap (`minimap` / `map_prompts`), building (`build_menu` / `crafting_resources`), team info (`team_info` / `player_count` / `elimination_counter`), round (`round_info` / `round_timer` / `storm_timer` / `storm_notifications`), experience (`experience_level` / `experience_supercharged` / `experience_ui`) and pickups (`pickup_stream`), chosen with a group of `@editable` logic values. After hiding for all existing players, hide for players who arrive via `Playspace.PlayerAddedEvent().Await()` too.
- To show a small per-player label at the bottom right (such as the current area name), keep one `canvas` + `text_block` per player with `canvas_slot{Anchors Min=Max=(1,1), Alignment (1,1), Offsets margin{Left := -M, Top := -M}, SizeToContent := true}` and rewrite it with `SetText` (the anchor of [VerseOnlyUI](VerseOnlyUI.md) set to (1,1); for an area-name delivery example see [02_SceneGraphDesign/SceneEventRouting](../02_SceneGraphDesign/SceneEventRouting.md)).

### 4. When moving between places: "restore the previous → hide the new"
- In the reverse order it is restored right after being hidden.
- If another process restores in the same frame, re-check after `Sleep(0.0)` that the player is still active and in the target area, and hide again ([UIStateSynchronization](UIStateSynchronization.md)). Showing for one frame is acceptable.
- A forced teleport or applying a device can bring the HUD back. Keep re-hiding until it settles (landing, apply finished).

(type-checked, v44.00)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }

# Where it lives: a device placed once in each destination area. When a player enters, restore the previous hiding, then hide again.
hud_move_device<public> := class(creative_device):
    @editable
    Zone:mutator_zone_device = mutator_zone_device{}

    OnBegin<override>()<suspends>:void =
        EnterSubscription := Zone.AgentEntersEvent.Subscribe(OnEntered)
        defer:
            EnterSubscription.Cancel()
        Sleep(Inf)

    OnEntered(Agent:agent):void =
        if (Player := player[Agent]):
            spawn{HideAfterMove(Player)}

    HideAfterMove(Player:player)<suspends>:void =
        Elements:[]hud_element_identifier = array{creative_hud_identifier_minimap{}, creative_hud_identifier_health{}}
        HUD := GetPlayspace().GetHUDController()
        # Restore the old hiding first, then hide anew. The reverse order is undone right away.
        HUD.ResetElementsForPlayer(Player, Elements)
        HUD.HideElementsForPlayer(Player, Elements)
        # If another process restores the HUD in the same frame, wait one frame and hide again only for a player who is still in the target area.
        Sleep(0.0)
        if (Player.IsActive[], Zone.IsInVolume[Player]):
            HUD.HideElementsForPlayer(Player, Elements)
```

### 5. Check for missing placement
- There was a case where an event was sent but the receiving component was not placed. After adding HUD control, check that the receivers are placed.

### 6. A hide is dropped by the HUD rebuild right after joining: re-apply after things settle (Unverified: inferred from supporting log evidence)
- When the reason for HUD control "hide status displays but keep the hotbar" was added right after joining (at the same time as the respawn notification), the client log showed "Tried to Add an already active Scene: UIScene_BRGameUI_Minimap", the HUD was rebuilt, and the minimap appeared. Re-apply only the HUD after the appearance settles (0.5 seconds). A reason with the same Key is replaced, so applying it repeatedly does not stack.
- Re-applying audio (Audio Mixer) fades other people who hear the same mix, so keep it separate ([AudioDevices](AudioDevices.md)).

### 7. The nameplate above other players' heads is not a HUD element (Partially verified: from reading tooltips; not confirmed in a live session)
- The standard player name above the head stays even if you hide the standard HUD. Verse has no switch API (and `hud_element_identifier` has none either; v43.00 digest). The setting is in island settings and the class designer. The class designer's name setting takes effect on the class of the person "whose name is being seen" (judged from the tooltip).
- The maximum selectable distance is in 10 m steps. Choose a step smaller than the distance to the neighboring target (the distance can be calculated from positions read through MCP).

### 8. Replace the look of the built-in HUD with a WBP: HUD Controller device + viewmodels (Unverified: public information from 2024-2026)
- Basic flow: add a Fortnite viewmodel to a WBP, bind widgets to the viewmodel values, then put the WBP into a HUD Controller device and set its alignment and position. No Verse is needed. The quickbar, equipped item, team information and more can be replaced.
- **Build a list from two WBPs**: (1) make a WBP for one entry; (2) place a Stack Box in the listing WBP, use "Add Viewmodel Extension" to choose (1) as the entry widget, and specify the entry viewmodel; (3) bind an array of viewmodels to the Stack Box's Set Items. The contents grow with the number of items.
  - Team names and icons: the entry viewmodel is `HUDPlayerInfoViewmodel` and the array is Team / Squad Info Array. As of October 2024, icons of players other than yourself displayed incorrectly, in the official sample as well.
  - Vote options (Vote Option devices): the array is VoteOptions. Adding devices adds entries.
- Ammo count of the equipped item: bind Visibility as well as the number. The ammo field appears for non-guns too, so convert `Is Magazine Type Weapon` to Visibility and show it only for weapons with a magazine.
- Custom health and shield bars (Official docs): for the number, convert the viewmodel's Health / Shield with `To Text (Double)` and bind it to a Text widget's Text property (health is a float, so the conversion is required). For circular or box bars, put a UI material instance into an Image's Brush, add the `Set Scalar Parameter` conversion function to the Brush, and bind Health to the parameter name (for example Progress; it must match the material exactly). Normalise Progress from 0 to 100 to match Fortnite's HP range.
  - If you only need your own values, the viewmodel is also available from Controlling Player Info on the Team/Squad Player Info List viewmodel. To split yourself and your squad into separate WBPs, use the HUD Controller Player Info viewmodel and make the squad side a list.
  - To display it, set Show HUD = Yes on the HUD Controller device and put the WBP in Player Info Widget Override.
- Speech-bubble chat: enable it in IslandSettings and choose one of the provided looks. As of May 2025, a custom WBP could only get the chat text from the viewmodel.

### Change in v43.00
- 43.00 improved the HUD controller so Apply Canvas Transform and Override Icon can be handled independently. If you need to adjust the standard HUD's position, re-check (Unverified (may have changed since v43)).

## Anti-patterns
- A resident component that Resets everyone on every global broadcast.
- Feature A and feature B each Resetting and clearing the other's hiding (use a single owner).
- Hiding everything at once with `creative_hud_identifier_all` and losing the interact prompt.

## Related
- [UIStateSynchronization](UIStateSynchronization.md)
- [AudioDevices](AudioDevices.md)
- [PlayerWidgetLifecycle](PlayerWidgetLifecycle.md)
- [VerseOnlyUI](VerseOnlyUI.md)
