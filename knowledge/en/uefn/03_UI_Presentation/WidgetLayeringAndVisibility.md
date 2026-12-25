# Layered display and visibility switching (menus, dialogs, interrupt displays)

> Summary: How to structure a dialog over a menu, page switching, and an interrupt display over the HUD: how many Widgets to add to `player_ui`, and what to switch visibility with.
> Applies to: UEFN v43.00

## Problem / Background
- A `ui_input_mode.All` Widget consumes all inputs, and a `None` Widget consumes none (digest description).
- Draw order is decided by ZOrder, and greater values are in front. Inside `player_ui` use the ZOrder of `player_ui_slot`; inside a canvas use the ZOrder of `canvas_slot`.
- If you stack several screens that take input, or leave the ZOrder equal inside one canvas, you lose track of which one is in front and which one takes the input.

## Solution

### 1. Gather an input-mode All screen into "one canvas (or one WBP)"
- Put the menu, the blocker and the dialog in one canvas and separate the layers explicitly with ZOrder (for example menu 0 / blocker 50 / dialog 100). Only one screen takes input, so opening, closing and the order are all decided inside this canvas.
- The blocker is a full-screen translucent `color_block`. But the blocker **stops only the mouse**. So that pad focus does not move to the menu below, set the menu below to `SetEnabled(false)` while the dialog is shown.
- A canvas itself cannot take focus. When opening and closing, call `SetFocus` directly on the target button.

(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }

# A part that gathers the menu, blocker and dialog into one canvas and opens/closes it
menu_layers<public> := class:
    Menu<public>:canvas = canvas{}
    Blocker<public>:color_block = color_block{}
    Dialog<public>:canvas = canvas{}
    MenuButton<public>:button_regular = button_regular{}
    CloseButton<public>:button_regular = button_regular{}

    # Call once when building the screen. Keep the dialog and blocker hidden at first
    MakeMenuRoot<public>():canvas =
        Root := canvas{}
        Root.AddWidget(canvas_slot{Widget := Menu, ZOrder := 0})
        Root.AddWidget(canvas_slot{Widget := Blocker, ZOrder := 50})
        Root.AddWidget(canvas_slot{Widget := Dialog, ZOrder := 100})
        # Put the buttons inside the Menu / Dialog canvases (the SetFocus target must be in the tree)
        Menu.AddWidget(canvas_slot{Widget := MenuButton})
        Dialog.AddWidget(canvas_slot{Widget := CloseButton})
        Blocker.SetVisibility(widget_visibility.Collapsed)
        Dialog.SetVisibility(widget_visibility.Collapsed)
        Root

    # Caller: make one menu_layers per player and call Show(Player) from start-up code. The only input-mode-All screen is this one Root
    Show<public>(Player:player):void =
        if (PlayerUI := GetPlayerUI[Player]):
            Root := MakeMenuRoot()
            PlayerUI.AddWidget(Root, player_ui_slot{InputMode := ui_input_mode.All})
            PlayerUI.SetFocus(MenuButton)

    # Call when a menu button is pressed
    OpenDialog<public>(PlayerUI:player_ui):void =
        Menu.SetEnabled(false)                     # prevents pad focus from leaking out
        Blocker.SetVisibility(widget_visibility.Visible)
        Dialog.SetVisibility(widget_visibility.Visible)
        PlayerUI.SetFocus(CloseButton)                   # on opening, focus the target button directly

    # Call when the dialog's close button is pressed (the reverse of OpenDialog)
    CloseDialog<public>(PlayerUI:player_ui):void =
        Dialog.SetVisibility(widget_visibility.Collapsed)
        Blocker.SetVisibility(widget_visibility.Collapsed)
        Menu.SetEnabled(true)
        PlayerUI.SetFocus(MenuButton)                    # on closing, return focus to the menu button
```

### 2. Do not attach and detach Widgets for screen transitions or advancing conversation lines
- Switch pages, each conversation line and choices **within one WBP using Verse fields**. Rewriting the field values is enough; do not rebuild the Widget.
- If "open" arrives again while it is shown, do not `AddWidget`; only re-apply `SetFocus`.

### 3. Choose the visibility-switching method by target
| Target | Recommended method |
|---|---|
| A part inside a WBP | a logic Verse field -> View Binding to Visibility ([UMG Verse fields and View Binding](UMGVerseFieldBinding.md)) |
| A part of a Verse-made widget (canvas / text_block and so on) | `SetVisibility(Visible / Collapsed)` |
| A whole WBP (an input-mode None HUD) | add and remove with `canvas.AddWidget` / `RemoveWidget`. Keep the display state yourself |
| A whole WBP (an input-mode All menu) | do not attach or detach; switch pages within one |

Switch a whole WBP with the methods in this table, not with `SetVisibility`. Layers of Verse-made widgets can be switched with `SetVisibility`.

### 4. An interrupt display that does not steal input: a separate Widget + high ZOrder + InputMode None
- Do not keep cut-ins and notifications in the main HUD; create them each time with `player_ui_slot{ZOrder := 1000, InputMode := ui_input_mode.None}` and remove them with `defer` (5 in [Base Design for Per-Player Widgets](PlayerWidgetLifecycle.md)).

(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }

# An interrupt display that does not steal input (cut-in, notification). Created each time and removed with defer
interrupt_view<public> := class:
    # Caller: spawn this when you want to show it. It disappears automatically after Seconds
    ShowFor<public>(Player:player, Content:widget, Seconds:float)<suspends>:void =
        if (PlayerUI := GetPlayerUI[Player]):
            Slot := player_ui_slot{ZOrder := 1000, InputMode := ui_input_mode.None}
            PlayerUI.AddWidget(Content, Slot)
            defer:
                PlayerUI.RemoveWidget(Content)
            Sleep(Seconds)
```
- Avoid positions that overlap the standard Fortnite HUD such as the minimap.

### 5. Fix the layers of a composite preview with ZOrder and switch only Visible / Collapsed
- Example: background material preview ZOrder 10 (full-screen anchor), frame preview ZOrder 20, operation UI ZOrder 100. Change only each layer's Visibility according to the selection.

### 6. Safe zone widget
- v43.00 added a safe zone widget to UMG. It keeps custom UI inside the safe area of the screen on console and mobile (release notes (v43.00)). Use it for UI placed at the screen edge.

## Anti-patterns
- Adding a dialog with a separate `AddWidget(...All)`, so that several screens take input.
- Assuming a blocker `color_block` also stops pad input.
- Rebuilding the Widget for each conversation line.
- Keeping two WBPs resident and switching the whole WBP with SetVisibility.

## Related
- [UMG Verse fields and View Binding](UMGVerseFieldBinding.md)
- [Why UMG cannot be pressed, drifts or blurs](UMGHitTestAndLayout.md)
- [Base Design for Per-Player Widgets](PlayerWidgetLifecycle.md)
