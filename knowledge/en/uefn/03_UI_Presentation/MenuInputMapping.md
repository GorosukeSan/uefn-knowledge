# Input While a Menu Is Shown (Input Mapping Attach/Detach, Press Events, Unusable Input Actions)

> Summary: Rules for receiving key input such as tab switching and back while a menu (input mode All) is shown. UI input actions do not arrive unless `MenuNavigationMapping` is active. Attach and detach with a reference count and call `RemoveInputMapping` only when it reaches 0. For "press once, act once" operations, wait on `BeginDetectEvent` (`TriggerActivationEvent` also arrives on release). `IA_UI_PrimaryBack` and similar fail validation on save. Adding the same Mapping repeatedly in a loop breaks input.
> Applies to: UEFN v44.00

## Problem / Background
- While `ui_input_mode.All` is active, character-control input actions do not arrive.
- UI input actions (such as NextTab in `/Verse.org/Input/UI`) do not arrive unless `MenuNavigationMapping` is active (inactive by default).
- If you close and reopen right away, the old widget's cleanup (`RemoveInputMapping`) arrives **after** the new widget's start (`AddInputMapping`), and input does not work even though the menu opened.
- `GetInputEvents(Action).TriggerActivationEvent` can arrive on **both press and release**, which causes a double handling that closes the menu screen below right after closing a dialog.

## Solution

### 1. Attach MenuNavigationMapping only while shown, with a reference count
- On show, `PlayerInput.AddInputMapping(MenuNavigationMapping)`; on close, remove it. But **count uses per player and call `RemoveInputMapping` only when it reaches 0**.
- Put this in a shared part (for example `menu_input_counter`). Factor it out when it is duplicated for the third time.
- Character-control Mappings are active by default. **Do not remove them** (removing makes movement impossible). `InteractMapping` (no `@experimental` in the v44.00 digest) should also only be added, not removed.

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
- `GetPlayerInput` is the `/Verse.org/Input` one (the `/UnrealEngine.com/ControlInput` version is deprecated).

### 2. For input you want only at the press moment, wait on BeginDetectEvent
- For "press once, act once" operations such as tab switching and confirm, use `GetInputEvents(Action).BeginDetectEvent.Await()`.
- `TriggerActivationEvent` can also arrive on release. Use it only for operations that are harmless if a release arrives after closing on press (closing with Back).
- Digest explanation: a single press delivers `BeginDetectEvent` → (`DetectionOngoingEvent`) → `TriggerActivationEvent` → `EndDetectEvent` in that order, and `BeginDetectEvent` and `EndDetectEvent` always fire as a pair. To count one press, `BeginDetectEvent` is reliable.

### 3. Usable UI inputs and default keys
| Action | Keyboard | Gamepad |
|---|---|---|
| NextTab / PreviousTab | E / Q | RB / LB |
| NextPage / PreviousPage | C / Z | RT / LT |
| Back | Esc | View (Back) button |

### 4. Unusable (reference-prohibited) input actions
- `IA_UI_PrimaryBack` (gamepad B equivalent), `IA_UI_PrimaryForward` and `/CommonUI/GenericInputActionDataTable` are prohibited references. **They compile, but fail validation on save with "Disallowed reference".** After saving, check the output log for `LogValkyrieValidation: Error: Disallowed reference`.
- Even if listed in the reference allow list, those that are `InternalOnly` (such as `IA_SwitchHotbar`) are invalid references.
- Conclusion: **a UI that closes with the gamepad B button cannot be built** (in v43.x). Use Back (Esc / View button) for going back.
- Esc is sometimes taken by Fortnite's menu and does not arrive. Also assign the back action to another input (for example weapon secondary) as insurance.

### 5. Conclusion on attach/detach: default to the reference count
- If you attach and never remove on close, `MenuNavigationMapping` (inactive by default) stays active from the first screen you show. In a v43.10 session, Esc was taken as UI Back and E as NextTab, and neither the Fortnite menu nor interaction worked. Removing it when no screen uses it (reference count) is the right form.
- Watch for a missed attach. If the Mapping is attached only when the count goes 0 → 1, once an attach is missed it is never attached. Do not add it before the character appears either (section 7).
- **Default to the reference count in 1 (remove only when it reaches 0)**. As a measure against a missed attach, not only at 0 → 1 but also on a trigger such as the character appearing (`respawned` and so on), re-check "it should be attached" and re-attach. A periodic re-Add breaks input (7), so on each trigger, Add only when "it has not been added to this same character yet".
- For what to do when the input action of the opening key is in the list that MCP cannot rewrite, see [UI and input for touch devices](TouchInputUI.md).

### 6. Scene Graph Input in v44.00 (`@experimental`; cannot be published)
The following is what the digest declarations and the v44.00 release notes describe.
- **`player_input.AddMapping(InputMapping)<transacts>:cancelable`**: each call becomes one "hold", and the mapping stays active until all holds are Cancelled. Cancel on the returned `cancelable` removes only that call's hold. `RemoveInputMapping` does not remove these holds. → This lets you avoid writing the reference count of 1 yourself, but since it is `@experimental`, an island you publish should use 1's `AddInputMapping` / `RemoveInputMapping` with your own reference count. Do not mix both, because a hold that `RemoveInputMapping` cannot remove would remain.
- **`player_input.Subscribe(E:entity, Priority:rational)<transacts>:cancelable`**: the entity receives `input_event` scene events. Override the component's `OnReceive` and handle by matching on `logic_input_event` / `float_input_event` / `vector_input_event` by type (it cannot be matched as plain `input_event(t)`). Returning `true` consumes it so it no longer reaches lower priorities. While the entity is not in the scene nothing arrives, and once it returns events arrive without resubscribing.
- Priorities are the bands of `InputPriorities` (highest first: `Modal` / `Menu` / `HUD` / `Game`). The gaps are wide, so you can slot your own priority between them. The same priority goes in subscription order.  If the dialog subscribes as `Modal` and the menu screen as `Menu`, and the dialog consumes the input, it does not reach the menu below.
- Contents of `input_event`: `Player`, `Action`, `Value` (0 for EndDetect), `Phase` (`input_evaluation_phase`: BeginDetect / DetectionOngoing / TriggerActivation / CancelActivation / EndDetect), `ElapsedSeconds`. To count one press, choose `Phase = BeginDetect` or `TriggerActivation` (same idea as 2).
- Known limitations (v44.00 release notes): input arrives only on the server. Consuming does not stop Fortnite-side actions (movement, shooting and so on). Comparing input actions with `=` can fail even when they match. The `Left` component of `Move` is positive when moving right.
- `GetInputEvents` description (digest declarations): subscribe during server setup. `<predicts>` handlers also run on the client.

### 7. Do not Add the same Mapping repeatedly in a loop. Once per character
- Avoid a periodic loop that redoes a `race` waiting for a press at a fixed interval and calls `AddInputMapping(RangedWeaponMapping)` on every cycle. In a v43.10 session, the input that opens the menu (WeaponSecondary) was contained in the same Mapping, and after the state changed (for example after getting off a vehicle) the menu would not open. **The assumption "Add does not increase however many times you call it (idempotent)" is wrong.** The corrupted state did not recover for the rest of that session.
- Form: Add only once to the same `fort_character`, and Add again only when a different `fort_character` comes back. Do not Add before the character appears. In v44.10 the `fort_character` stays the same after a respawn ([Attaching things to a player](../02_SceneGraphDesign/PlayerEntity.md)), so calling `Ensure` on respawn does not Add again; it only attaches the Mapping for players who did not have it yet. An added Mapping survives a respawn: in v44.10, `TraversalMapping` stayed added, or stayed removed, after the player came back. Keep the record in a session-lifetime owner (a module-level `weak_map(player, …)` becomes save data; [01_VerseLanguage/WeakMapScopes](../01_VerseLanguage/WeakMapScopes.md)), and delete the rows of players who left.

```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Assets }
using { /Verse.org/Input }
using { /Verse.org/Simulation }

# Do not call it from a periodic loop. Callers: a handler for joining, respawning and similar triggers (does nothing for the same fort_character),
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
- Once it was broken, these remedies did not work: Adding `MenuNavigationMapping` after getting off, Adding `RangedWeaponMapping` right after getting off, and swapping the order of detaching the vehicle's camera and control devices.
- Call the reference count's `Release` in `defer`. If it is stopped from outside (loses a race), the count does not come back.

### 8. Assign a key to a button: `TriggeringInputAction`
- `button` (`/UnrealEngine.com/Temporary/UI`) and `button_loud` / `button_regular` / `button_quiet` (`/Fortnite.com/UI`) have `var TriggeringInputAction:?input_action(logic)`. The UI input action you set fires that button's `OnClick` (v44.00 digest; not marked `@experimental`).
- **You must `AddInputMapping` the mapping that contains the action when you show the UI.** Without it no input arrives and the button stays an ordinary button.
- The available actions are fixed per mapping in `/Verse.org/Input/UI` (v44.00 digest): `MenuNavigationMapping` (section 3), `InventoryMenuMapping` (Use = F / gamepad top button, Inspect = I / left button, Sort = V / right stick click, Drop = X / left stick click), `CraftingMenuMapping` (Craft / Inspect / Favorite / Scrap), `MapMenuMapping` (Track / PlaceMarker / Reset / ToggleView / ZoomIn / ZoomOut).
- Add and remove mappings as in sections 1, 5 and 7 (reference counting; do not re-add periodically). The sample below only adds; use the form from section 1 to remove.

(type-checked, v44.00)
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
- [Showing Key Icons with ActionWidget](ActionWidgetKeyIcons.md)
- [Gamepad Focus and Directional Navigation](GamepadFocusNavigation.md)
- [UI and input for touch devices](TouchInputUI.md)
- [Base Design for Per-Player Widgets](PlayerWidgetLifecycle.md)
- [01_VerseLanguage/WeakMapScopes](../01_VerseLanguage/WeakMapScopes.md)
