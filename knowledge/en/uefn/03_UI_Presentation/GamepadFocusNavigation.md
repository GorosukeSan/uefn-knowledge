# Gamepad Focus and Directional Navigation

> Summary: Required settings for menus operable with a gamepad, and how to fix focus that disappears or cannot reach a button. `player_ui.SetFocus` does nothing (and gives no error) if the target cannot receive focus. If the focused button becomes Collapsed, focus is lost. Directional movement goes to a button that overlaps "the band made by extending the current button's width in that direction".
> Applies to: UEFN v43.00 | Confidence: Partially verified (live-session records; versions are noted per item)

## Problem / Background
- `player_ui.SetFocus` **does nothing (and gives no error)** if the target cannot receive focus.
- If the focused button becomes Collapsed, focus is lost and nothing can be operated with the gamepad.
- Directional input cannot reach the target button (such as Close). Per-button `navigation` settings cannot be created from MCP.

## Solution

### 1. Required WBP settings
- In the UserWidget class defaults, set `bIsFocusable = true` and `DesiredFocusWidget = <an always-visible button>`. If the root widget is not focusable, `SetFocus` has no effect.
- The Visibility of the button to focus must be `Visible`. With `SelfHitTestInvisible`, focus does not enter.
- There was a case where saving in the editor reverted these values. Re-read the values after saving to check.

### 2. Call SetFocus after display (OnShown), and re-apply when the state changes
- After `AddWidget`, call `SetFocus` at the point where you know the widget is displayed (for example after waiting one frame). `OnShown` is not an Epic event name but our own function name in this page, called by whoever did the `AddWidget` at that point.
- If page switching or regenerating a list makes the focus target Collapsed, call the "open" process again (if already shown, just re-apply `SetFocus`).
- A canvas cannot take focus, so specify the button inside it directly, not the canvas.

```verse
# fragment: OnShown is our own function (not an Epic event)
OnShown(PlayerUI:player_ui, Menu:menu_widget):void =
    PlayerUI.SetFocus(Menu.DefaultButton)   # the button inside, not the canvas
```

#### Example: show first, then focus a button

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }

menu_focus_device := class(creative_device):
    @editable
    OpenButton:button_device = button_device{}

    ConfirmText<localizes>:message = "OK"
    CloseText<localizes>:message = "Close"

    OnBegin<override>()<suspends>:void =
        Subscription := OpenButton.InteractedWithEvent.Subscribe(OnOpen)
        defer:
            Subscription.Cancel()
        Sleep(Inf)

    OnOpen(Agent:agent):void =
        if (Player := player[Agent], PlayerUI := GetPlayerUI[Player]):
            spawn{ShowMenu(Player, PlayerUI)}

    ShowMenu(Player:player, PlayerUI:player_ui)<suspends>:void =
        Confirm := button_loud{DefaultText := ConfirmText}
        Close := button_loud{DefaultText := CloseText}
        Menu := stack_box:
            Orientation := orientation.Vertical
            Slots := array:
                stack_box_slot{Widget := Confirm}
                stack_box_slot{Widget := Close}
        Root := canvas:
            Slots := array:
                canvas_slot:
                    Anchors := anchors{Minimum := vector2{X := 0.5, Y := 0.5}, Maximum := vector2{X := 0.5, Y := 0.5}}
                    Alignment := vector2{X := 0.5, Y := 0.5}
                    SizeToContent := true
                    Widget := Menu
        PlayerUI.AddWidget(Root, player_ui_slot{InputMode := ui_input_mode.All})
        # Focus after it is shown, on a button rather than the canvas
        Sleep(0.0)
        PlayerUI.SetFocus(Confirm)
        Confirmed := race:
            block:
                Confirm.OnClick().Await()
                true
            block:
                Close.OnClick().Await()
                false
            block:
                AwaitLeave(Player)
                false
        if (Player.IsActive[]):
            PlayerUI.RemoveWidget(Root)
        if (Confirmed?):
            Print("confirmed")

    AwaitLeave(Target:player)<suspends>:void =
        loop:
            Left := GetPlayspace().PlayerRemovedEvent().Await()
            if (Left = Target):
                break
```

This is a menu built with Verse only, without a WBP. After `AddWidget` it waits one frame, then calls `SetFocus` on a button rather than the canvas. The close button always stays visible so focus always has somewhere to go. Confirm, close or leaving the game ends the wait, so no button wait is left behind for a player who left. Gamepad behavior has not been confirmed in a live session.

### 3. Always keep at least one focus target
- Even when a list has 0 items, **show one dummy tile** such as "No items".
- Do not Collapse empty slots; keep them visible, lower `RenderOpacity` and make pressing do nothing; this keeps the grid from collapsing and keeps focus reachable ([UMGVerseFieldBinding](UMGVerseFieldBinding.md)).

### 4. Directional movement goes to a button within "the current button's width extended in that direction"
- For a down input, the candidates are buttons that overlap a band made by extending the current button's width straight down. A button outside the band cannot be reached.
- Fixes:
  - Widen the hit width of the target button (Close and so on) so it lies directly below any button on the left or right (for example about twice the drawn width).
  - Put the target button in the same StackBox as the row above so the vertical and horizontal positions line up (reachable directly below at any aspect ratio).
  - Widen the hit area beyond the image and overlap the neighboring column (at the drawn size it could not move to the button in the neighboring column; overlapping by a few px made it work). A transparent button shows no focus, so show a separate visible frame.
- If a card at the edge disappears in a tab with few products, the route is cut. On screens where the item count changes, check reachability "at the minimum count".

### 5. Keep focus from escaping to the menu under an overlapping dialog
- Occlusion stops only the mouse. While a dialog is shown, use `SetEnabled(false)` on the menu beneath ([WidgetLayeringAndVisibility](WidgetLayeringAndVisibility.md)).

### 6. Two causes of the gamepad confirm not working: no default focus, and the button is hidden at SetFocus time (Partially verified: from reading code and the WBP; not confirmed in a live session)
- (1) The class defaults were still `bIsFocusable = false` / `desiredFocusWidget = None`. Set `true` / the button name with `ObjectToolset.SetProperties(<WBP>.Default__<WBP>_C)` → Compile → save (re-read after saving to check that the values from 1 do not revert).
- (2) The OK button's visibility flag was set to true after calling `ShowUI` (which does `SetFocus`), so the button was Collapsed when focus was applied. Decide the display state first, then `SetFocus`.
- The first focus is decided by the WBP class default `desiredFocusWidget`. Verse's `SetFocus` only points at the WBP, and which button is left to the WBP (Verse is not needed to change the initial focus).

### 7. Choosing the focused button from Verse (Partially verified: confirmed in an implementation; a different approach is not confirmed in a live session)
- Per-button destination settings (`navigation`) do not appear in `ListProperties`, and `GetProperties` says "could not be read", so MCP cannot read or write them. The B button cannot be used ([MenuInputMapping](MenuInputMapping.md)).
- There is no way to give focus directly to a button inside UMG from Verse (as of v43.00). Pass destinationContext = the widget's button and `SetFocus` as the execution target of `AddViewCondition`, and build it as an argument-less function (assign signals, such as int `SpotlightFocusRequest` 1000–1999 → each button).
- However, the moment you switch from mouse to gamepad, CommonUI re-applies focus to the default button with `Focused desired target <WBP>`. Check `PreferredInputMethod` every 0.25 seconds and move focus again when it changes to gamepad (Verse has no notification for input-method changes; [TouchInputUI](TouchInputUI.md)). A `SetFocus` right after closing a conversation may arrive before the menu is enabled again and miss (Unverified: inference).

### 8. Do not disable the purchase button even when the player cannot afford it (Partially verified: implementation and read-back; gamepad operation not confirmed)
- Disabling a button drops gamepad focus. Keep the button always enabled, decide whether the player can pay at the moment it is pressed, and play an error sound (it also works if the player's balance increases during the dialog).
- If you put a separate `audio_component` for the error sound on the same route as the confirm sound, the side that receives first consumes the notification and the error sound can play when the action succeeded. Do not put it under the menu; place one in the world and share it. Choose the sound from the Creative sounds exposed by `UEFN_Expose_CreativeSounds` (such as `Target_Error_Cue`). If `SetClassicDeviceOption` rejects it, set the `audio` property directly.

## Anti-patterns
- Setting a button to `SelfHitTestInvisible` for decoration (it can no longer take focus).
- Calling `SetFocus(canvas)` and assuming it worked.
- Showing nothing for a 0-item list (focus is lost and even closing becomes impossible).

## Related
- [MenuInputMapping](MenuInputMapping.md)
- [TouchInputUI](TouchInputUI.md)
- [WidgetLayeringAndVisibility](WidgetLayeringAndVisibility.md)
- [UMGVerseFieldBinding](UMGVerseFieldBinding.md)
- [PlayerWidgetLifecycle](PlayerWidgetLifecycle.md)
