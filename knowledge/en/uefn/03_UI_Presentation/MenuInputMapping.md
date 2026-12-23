# Input While a Menu Is Shown (Input Mapping Attach/Detach, Press Events, Unusable Input Actions)

> Summary: Rules for receiving key input such as tab switching and back while a menu (input mode All) is shown. UI input actions do not arrive unless `MenuNavigationMapping` is active. Attach and detach with a reference count and call `RemoveInputMapping` only when it reaches 0. For "press once, act once" operations, wait on `BeginDetectEvent` (`TriggerActivationEvent` also arrives on release). `IA_UI_PrimaryBack` and similar fail validation on save. Adding the same Mapping repeatedly in a loop breaks input.
> Applies to: UEFN v44.00 | Confidence: Partially verified (live-session records; versions are noted per item)

## Problem / Background
- While `ui_input_mode.All` is active, character-control input actions do not arrive.
- UI input actions (such as NextTab in `/Verse.org/Input/UI`) do not arrive unless `MenuNavigationMapping` is active (inactive by default).
- If you close and reopen right away, the old widget's cleanup (`RemoveInputMapping`) arrives **after** the new widget's start (`AddInputMapping`), and input does not work even though the menu opened.
- `GetInputEvents(Action).TriggerActivationEvent` can arrive on **both press and release**, which caused a double handling that closed the menu screen below right after closing a dialog.

## Solution

### 1. Attach MenuNavigationMapping only while shown, with a reference count
- On show, `PlayerInput.AddInputMapping(MenuNavigationMapping)`; on close, remove it. But **count uses per player and call `RemoveInputMapping` only when it reaches 0**.
- Put this in a shared part (for example `menu_input_counter`). Factor it out when it is duplicated for the third time.
- Character-control Mappings are active by default. **Do not remove them** (removing makes movement impossible). `InteractMapping` has no `@experimental` in the v44.00 digest. Whether it is active by default is unknown, so only add it and do not remove it.

```verse
using { /Verse.org/Assets }
using { /Verse.org/Input }
using { /Verse.org/Input/UI }
using { /Verse.org/Simulation }

# Caller: call Acquire when the menu is shown and Release (in defer) when it is hidden
menu_input_counter := class:
    var Counts:[player]int = map{}

    Acquire(Player:player):void =
        N := Counts[Player] or 0
        if (N = 0, Input := GetPlayerInput[Player]):
            Input.AddInputMapping(MenuNavigationMapping)
        if (set Counts[Player] = N + 1) {}

    Release(Player:player):void =
        N := Counts[Player] or 0
        if (N <= 1, Input := GetPlayerInput[Player]):
            Input.RemoveInputMapping(MenuNavigationMapping)
        if (set Counts[Player] = Max(N - 1, 0)) {}

# Wait for the press moment only (do not finish for a player whose input cannot be obtained). The caller runs it in a suspends context
AwaitPress(Player:player, Action:input_action(logic))<suspends>:void =
    if (Input := GetPlayerInput[Player]):
        Input.GetInputEvents(Action).BeginDetectEvent.Await()
    else:
        Sleep(Inf)
```
(type-checked, v44.00)
- `GetPlayerInput` is the `/Verse.org/Input` one (the `/UnrealEngine.com/ControlInput` version is deprecated). `player_input.AddInputMapping` / `RemoveInputMapping` / `GetInputEvents` were confirmed in the digest declarations.

### 2. For input you want only at the press moment, wait on BeginDetectEvent
- For "press once, act once" operations such as tab switching and confirm, use `GetInputEvents(Action).BeginDetectEvent.Await()`.
- `TriggerActivationEvent` can also arrive on release. Use it only for operations that are harmless if a release arrives after closing on press (closing with Back).
- Digest explanation: a single press delivers `BeginDetectEvent` → (`DetectionOngoingEvent`) → `TriggerActivationEvent` → `EndDetectEvent` in that order, and `BeginDetectEvent` and `EndDetectEvent` always fire as a pair. To count one press, `BeginDetectEvent` is reliable.
- Disputed: the cause of `TriggerActivationEvent` also arriving on release is an inference (the phenomenon was confirmed in a live session). The `logic` value may be arriving as true on press and false on release; if so, handling only when the value is true is an option (unconfirmed).

### 3. Usable UI inputs and default keys
| Action | Keyboard | Gamepad |
|---|---|---|
| NextTab / PreviousTab | E / Q | RB / LB |
| NextPage / PreviousPage | C / Z | RT / LT |
| Back | Esc | View (Back) button |

### 4. Unusable (reference-prohibited) input actions
- `IA_UI_PrimaryBack` (gamepad B equivalent), `IA_UI_PrimaryForward` and `/CommonUI/GenericInputActionDataTable` are prohibited references. **They compile, but fail validation on save with "Disallowed reference".** After saving, check the output log for `LogValkyrieValidation: Error: Disallowed reference`.
- Even if listed in the reference allow list, those that are `InternalOnly` (such as `IA_SwitchHotbar`) are invalid references.
- Conclusion: **a UI that closes with the gamepad B button cannot be built** (in v43.x; not checked in v44.00). Use Back (Esc / View button) for going back.
- Esc is sometimes taken by Fortnite's menu and does not arrive. Also assign the back action to another input (for example weapon secondary) as insurance.

### 5. Conclusion on attach/detach: default to the reference count. "Never remove, add every time" is Disputed
The records seen in a live session disagree.
- When unified to attach-and-keep (not removing on close), `MenuNavigationMapping` (inactive by default) stayed active from the moment an intro screen was shown, Esc was taken as UI Back and E as NextTab, and neither the Fortnite menu nor interaction worked. Removing it when no screen uses it (reference count) is the right form (Partially verified (v43.10, live session)).
- Conversely, for a case where late joiners could not press Menu / OK, dropping `RemoveInputMapping` and only calling Add every time it is shown fixed it in a single check. But this form risks bringing back the symptom above, "Esc is taken when left attached", and the disagreement remains.
- Candidate causes of late joiners being unable to press: (a) the Mapping is attached only when the count goes 0 → 1, so once an attach is missed it is never attached; (b) the base of the control UI was added before the character appeared (Unverified: inference).
- Conclusion: **default to the reference count in 1 (remove only when it reaches 0)**. As a measure against a missed attach, not only at 0 → 1 but also on a trigger such as the character appearing (`respawned` and so on), re-check "it should be attached" and re-attach. A periodic re-Add breaks input (confirmed once in a live session; 7), so on each trigger, Add only when "it has not been added to this same character yet".
- Disputed: whether "never remove, add every time" can fix late joiners' unusable input without stealing Esc / E is unverified. Rewrite this section once settled.
- For what to do when the input action of the opening key is in the list that MCP cannot rewrite, see [TouchInputUI](TouchInputUI.md).

### 6. Scene Graph Input in v44.00 (`@experimental`; cannot be published)
Content of the digest declarations and the v44.00 release notes. Runtime behavior is not confirmed.
- **`player_input.AddMapping(InputMapping)<transacts>:cancelable`**: each call becomes one "hold", and the mapping stays active until all holds are Cancelled. Cancel on the returned `cancelable` removes only that call's hold. `RemoveInputMapping` does not remove these holds. → This lets you avoid writing the reference count of 1 yourself, but since it is `@experimental`, an island you publish should use 1's `AddInputMapping` / `RemoveInputMapping` with your own reference count. Do not mix both, because a hold that `RemoveInputMapping` cannot remove would remain.
- **`player_input.Subscribe(E:entity, Priority:rational)<transacts>:cancelable`**: the entity receives `input_event` scene events. Override the component's `OnReceive` and handle by matching on `logic_input_event` / `float_input_event` / `vector_input_event` by type (it cannot be matched as plain `input_event(t)`). Returning `true` consumes it so it no longer reaches lower priorities. While the entity is not in the scene nothing arrives, and once it returns events arrive without resubscribing.
- Priorities are the bands of `InputPriorities` (highest first: `Modal` / `Menu` / `HUD` / `Game`). The gaps are wide, so you can slot your own priority between them. The same priority goes in subscription order. → Problems like "closing a confirmation dialog also closed the menu screen below" (the double handling in 2) are expected to be avoidable by making the dialog `Modal` and the menu screen `Menu` and consuming (Unverified).
- Contents of `input_event`: `Player`, `Action`, `Value` (0 for EndDetect), `Phase` (`input_evaluation_phase`: BeginDetect / DetectionOngoing / TriggerActivation / CancelActivation / EndDetect), `ElapsedSeconds`. To count one press, choose `Phase = BeginDetect` or `TriggerActivation` (same idea as 2).
- Known limitations (v44.00 release notes): input arrives only on the server. Consuming does not stop Fortnite-side actions (movement, shooting and so on). Comparing input actions with `=` can fail even when they match. The `Left` component of `Move` is positive when moving right.
- `GetInputEvents` description (digest declarations): subscribe during server setup. `<predicts>` handlers also run on the client.

### 7. Do not Add the same Mapping repeatedly in a loop. Once per character (Partially verified (v43.10; one check))
- A periodic loop that redid a `race` waiting for a press at a fixed interval was calling `AddInputMapping(RangedWeaponMapping)` on every cycle. The input that opens the menu (WeaponSecondary) is contained in the same Mapping, the repeated re-Add corrupted the input state, and after the state changed (for example after getting off a vehicle) the menu would not open. **The assumption "Add does not increase however many times you call it (idempotent)" is wrong.** The corrupted state did not recover for the rest of that session.
- It happened through the overlap of two changes (a new wait function that Adds on every call + re-evaluation at a fixed interval). Narrowing "since when" with the revision history is quick.
- Form: Add only once to the same `fort_character`, and Add again when the character changes (after respawn). Do not Add before the character appears. Keep the record in a session-lifetime owner (a module-level `weak_map(player, …)` becomes save data; [01_VerseLanguage/WeakMapScopes](../01_VerseLanguage/WeakMapScopes.md)), and delete the rows of players who left.

```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Assets }
using { /Verse.org/Input }
using { /Verse.org/Simulation }

# Do not call it from a periodic loop. Callers: a handler for the character appearing (respawn) and similar triggers,
# and Forget from a handler for a player leaving.
mapping_once := class:
    var AddedChar<private>:[player]fort_character = map{}

    IsAddedFor<private>(Player:player, Char:fort_character)<transacts><decides>:void =
        Prev := AddedChar[Player]
        Prev = Char

    Ensure(Player:player, Mapping:input_mapping):void =
        if:
            Char := Player.GetFortCharacter[]
            not IsAddedFor[Player, Char]
            Input := GetPlayerInput[Player]
        then:
            Input.AddInputMapping(Mapping)
            if (set AddedChar[Player] = Char) {}

    # Remove the row of a player who left.
    Forget(Player:player):void =
        var Rest:[player]fort_character = map{}
        for (Key -> Value : AddedChar, Key <> Player):
            if (set Rest[Key] = Value) {}
        set AddedChar = Rest
```
(type-checked, v44.00)
- Remedies that did not work (counter-examples; all results in a live session): Adding `MenuNavigationMapping` after getting off (no effect; also conflicts with 5's "Esc is taken when left attached"), Adding `RangedWeaponMapping` right after getting off, and swapping the order of detaching the vehicle's camera and control devices. The theory that "sitting cuts the weapon input and it is not re-added" was also refuted by the observation that "it breaks just by equipping".
- Whether places that "Add on every press / every open" (not periodic) do harm is unconfirmed (Unverified).
- Call the reference count's `Release` in `defer`. If it is stopped from outside (loses a race), the count does not come back (Unverified: build only).

### 8. Assign a key to a button: `TriggeringInputAction`
- `button` (`/UnrealEngine.com/Temporary/UI`) and `button_loud` / `button_regular` / `button_quiet` (`/Fortnite.com/UI`) have `var TriggeringInputAction:?input_action(logic)`. The UI input action you set fires that button's `OnClick` (v44.00 digest; not marked `@experimental`).
- `OnClick` arrived just by pressing the matching key, even without focus, and the key prompt switched between gamepad and keyboard (Unverified: public information from around v39.50). However, **you must `AddInputMapping` the mapping that contains the action when you show the UI**. Without it no input arrives and the button stays an ordinary button.
- The available actions are fixed per mapping in `/Verse.org/Input/UI` (v44.00 digest): `MenuNavigationMapping` (section 3), `InventoryMenuMapping` (Use = F / gamepad top button, Inspect = I / left button, Sort = V / right stick click, Drop = X / left stick click), `CraftingMenuMapping` (Craft / Inspect / Favorite / Scrap), `MapMenuMapping` (Track / PlaceMarker / Reset / ToggleView / ZoomIn / ZoomOut).
- Add and remove mappings as in sections 1, 5 and 7 (reference counting; do not re-add periodically). The sample below only adds; use the form from section 1 to remove.

(type-checked, v44.00; not checked in a live session)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Input }
using { /Verse.org/Input/UI }
using { /Verse.org/Simulation }

# Where: one device in the level. Shows each player present at start a button that the F key also presses
key_button_device<public> := class(creative_device):
    Label<localizes>:message = "Use"

    OnBegin<override>()<suspends>:void =
        for (Player : GetPlayspace().GetPlayers()):
            Show(Player)

    Show(Player:player):void =
        Button := button_regular{DefaultText := Label}
        # Use (F) of InventoryMenuMapping fires OnClick
        set Button.TriggeringInputAction = option{Use}
        Button.OnClick().Subscribe(OnClicked)
        if (Input := GetPlayerInput[Player], PlayerUI := GetPlayerUI[Player]):
            # Without this mapping the input does not arrive
            Input.AddInputMapping(InventoryMenuMapping)
            PlayerUI.AddWidget(Button, player_ui_slot{InputMode := ui_input_mode.All})

    OnClicked(Message:widget_message):void =
        Print("Clicked")
```

## Anti-patterns
- Thinking "Add is the same however many times you call it" and calling `AddInputMapping` on every periodic loop or wait restart (input breaks and does not recover during the session).
- Unconditionally calling `RemoveInputMapping` on every close (input dies from the reopen race).
- Using `TriggerActivationEvent` for tab switching so one press advances two tabs.
- Judging `IA_UI_PrimaryBack` as OK because the build passed (it fails on save).

## Related
- [ActionWidgetKeyIcons](ActionWidgetKeyIcons.md)
- [GamepadFocusNavigation](GamepadFocusNavigation.md)
- [TouchInputUI](TouchInputUI.md)
- [PlayerWidgetLifecycle](PlayerWidgetLifecycle.md)
- [01_VerseLanguage/WeakMapScopes](../01_VerseLanguage/WeakMapScopes.md)
