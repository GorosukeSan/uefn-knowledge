# Base Design for Per-Player Widgets (Show, Wait, Auto-Close)

> Summary: The shape of the base class to build first when making a mechanism that shows and hides UI per player. The base guarantees "no wait is left behind when something outside closes the UI", "it closes automatically on leave, respawn and death", and "the input mode is fixed for HUDs and menus". `Hide()` always Signals `HiddenEvent`, and button waits are raced against HiddenEvent and Hide is called outside the race.
> Applies to: UEFN v43.00 | Confidence: Unverified (based on v43 digest declarations and a design summary; runtime behavior is unverified)

## Problem / Background
- When you write a UI wait (waiting for a button), **the wait stays forever when the UI is closed by an external cause** such as leave, respawn, round end or forced teleport.
- Writing `AddWidget` / `RemoveWidget` / input mode / focus per feature scatters bugs: double display, forgotten closes, input left stolen.
- Your own "is shown" flag drifts from the real state of the Widget.

## Solution

### 1. The base holds Player, the shown Widget and HiddenEvent, and Hide always Signals
- `Hide()` **always calls `HiddenEvent.Signal()`**, even if `GetPlayerUI[]` fails (even for a player who already left). Waiters exit on this event.
- Decide double display not with your own flag but by "whether a shown Widget is held" (an option or a player→Widget map).

```verse
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/UI }

# Derived classes implement only CreateWidget. Caller: call Show() / Hide() from a feature's start and end handling
player_widget_base := class<abstract>:
    Player:player
    HiddenEvent:event() = event(){}
    InputMode:ui_input_mode = ui_input_mode.None
    var Current:?widget = false

    CreateWidget():widget

    Show():void =
        if (PlayerUI := GetPlayerUI[Player]):
            if (W := Current?):
                # Re-Show while shown only re-applies focus
                if (InputMode = ui_input_mode.All):
                    PlayerUI.SetFocus(W)
            else:
                W := CreateWidget()
                PlayerUI.AddWidget(W, player_ui_slot{InputMode := InputMode})
                set Current = option{W}

    Hide():void =
        if (PlayerUI := GetPlayerUI[Player], W := Current?):
            PlayerUI.RemoveWidget(W)
        set Current = false
        HiddenEvent.Signal()                    # always notify, even if PlayerUI cannot be obtained
```
(type-checked, v44.00)

Unverified: the code above is a minimal form combined from several implementations. For when to call `SetFocus`, see [GamepadFocusNavigation](GamepadFocusNavigation.md) (after your own `OnShown`-style step, called once displayed, is reliable; not right after `AddWidget`).

### 2. Fix the input mode with two derived kinds
- Display-only HUD: `ui_input_mode.None` (does not steal movement or camera control).
- Interactive menu: `ui_input_mode.All` + `SetFocus` after display. The first `SetFocus` is done by the derived class (or the caller) after display. The `SetFocus` in the sample in section 1 only re-applies on a re-Show.
- A feature chooses "HUD derived" or "menu derived" and writes only `CreateWidget`. Do not let each feature specify the input mode.

### 3. Race a button wait against HiddenEvent, return a value, and Hide outside the race
- If you call `Hide()` inside a race branch, the HiddenEvent branch completes first and the following processing is cut off.

```verse
# NG: calling Hide() inside a race branch lets the HiddenEvent branch finish first and cuts off what follows
Choice := race:
    block:
        HiddenEvent.Await()
        0
    block:
        OkButton.OnClick().Await()
        Hide()
        1
```

- Have the branches return a value, and Hide **after leaving the race**, then move on to the next screen. Signal any notification needed before closing ahead of Hide.

```verse
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/UI }

# Caller: call RunDialog() in a suspends context and decide the next screen from the return value (0 = closed / 1 = OK / 2 = cancel)
dialog_demo := class:
    OkButton:button_regular = button_regular{}
    CancelButton:button_regular = button_regular{}
    HiddenEvent:event() = event(){}

    Hide():void =
        HiddenEvent.Signal()

    RunDialog()<suspends>:int =
        Choice := race:
            block:
                HiddenEvent.Await()
                0
            block:
                OkButton.OnClick().Await()
                1
            block:
                CancelButton.OnClick().Await()
                2
        Hide()        # close outside the race
        Choice
```
(type-checked, v44.00)

### 4. A manager component holds a player→Widget map and auto-closes on external causes
- An abstract component holding `[player]player_widget_base` receives show/hide events and leaves only `CreateWidget` to derived classes.
- Triggers to auto-close: player leave (`PlayerRemovedEvent`), respawn, forced teleport, character death, round end (close all).
- Close-all **iterates the map's keys**, not the playspace's player list (so players who already left are also removed).
- Only HUDs that should stay shown override the "keep after respawn" flag.
- After closing, call the widget's own cleanup function (our own `OnRemoved`, not an Epic event) and release button Subscribes (to prevent leftover subscriptions).

(type-checked, v44.00)
```verse
using { /Fortnite.com/UI }
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/UI }

# Base class: same shape as player_widget_base in section 1.
player_widget_base := class<abstract>:
    Player:player
    HiddenEvent:event() = event(){}
    InputMode:ui_input_mode = ui_input_mode.None
    var Current:?widget = false

    CreateWidget():widget

    Show():void =
        if (PlayerUI := GetPlayerUI[Player]):
            if (W := Current?):
                if (InputMode = ui_input_mode.All):
                    PlayerUI.SetFocus(W)
            else:
                W := CreateWidget()
                PlayerUI.AddWidget(W, player_ui_slot{InputMode := InputMode})
                set Current = option{W}

    Hide():void =
        if (PlayerUI := GetPlayerUI[Player], W := Current?):
            PlayerUI.RemoveWidget(W)
        set Current = false
        HiddenEvent.Signal()

# A derived class implements only CreateWidget.
simple_hud_widget := class<final>(player_widget_base):
    CreateWidget<override>():widget = canvas{}

# Where it lives: attach to one entity. Other features call Open / Close / CloseAll.
widget_manager_component<public> := class<final_super>(component):
    var Widgets:[player]simple_hud_widget = map{}
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = array{Playspace.PlayerRemovedEvent().Subscribe(OnPlayerRemoved)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    Open<public>(Player:player):void =
        if (not Widgets[Player]):
            Widget := simple_hud_widget{Player := Player}
            Widget.Show()
            if (set Widgets[Player] = Widget) {}

    Close<public>(Player:player):void =
        if (Widget := Widgets[Player]):
            Widget.Hide()
        var Rest:[player]simple_hud_widget = map{}
        for (Key -> Value : Widgets, Key <> Player):
            if (set Rest[Key] = Value) {}
        set Widgets = Rest

    # Walk the keys of the map, not the playspace's player list, so players who already left are also closed.
    CloseAll<public>():void =
        for (Player -> Widget : Widgets):
            Widget.Hide()
        set Widgets = map{}

    # Automatic close on leaving. Call Close from other triggers (respawn, death, round end) in the same way.
    OnPlayerRemoved(Player:player):void =
        Close(Player)
```

### 5. Bound the lifetime with a race in the run function and defer
- Run the internal run function as `race: Run() / HiddenEvent.Await() / wait for death`, and `Hide` whichever ends first.
- For interrupt displays (such as cut-ins), create them every time and put `RemoveWidget` in `defer`. Even if the race is cut off at round end nothing is left behind, and cleanup for late joiners and leavers is unnecessary.

```verse
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/UI }

# Caller: call ShowCutIn(Player) from a show's start handling (in a suspends context)
ShowCutIn(Player:player)<suspends>:void =
    if (PlayerUI := GetPlayerUI[Player]):
        W := canvas{}
        PlayerUI.AddWidget(W, player_ui_slot{ZOrder := 1000, InputMode := ui_input_mode.None})
        defer:
            PlayerUI.RemoveWidget(W)
        Sleep(2.0)
```
(type-checked, v44.00)

### 6. Count open UIs in the base
- +1 only on new creation, −1 only when actually removed (a re-Show while shown only re-applies focus, so it is not counted).
- Use it for conditions such as "show the main HUD's entry button only when there are 0 other UIs".

## Anti-patterns
- Calling Hide inside a race branch so the following processing disappears.
- Returning early when `GetPlayerUI[]` fails at the start of `Hide()` and not Signaling HiddenEvent (the wait leaks).
- Checking double display with an independent bool flag.
- Building "close when defeated" as a loop that checks `IsActive[]` every frame for each shown UI (it becomes a 30 Hz loop per simultaneously open person). Wait on `EliminatedEvent()` / leave / state-change events in a race (5). Unverified (the load difference is an estimate from reading the code).
- Walking into the UI's internal structure directly from an upper Manager, such as `Controllers[P].HudWidget.Panel.UpdateX(...)` (changing the UI structure breaks many places). Move it to a controller method or event ([PresentationDecoupling](PresentationDecoupling.md)).

## Related
- [GamepadFocusNavigation](GamepadFocusNavigation.md)
- [MenuInputMapping](MenuInputMapping.md)
- [PresentationDecoupling](PresentationDecoupling.md)
- [FortniteHUDControl](FortniteHUDControl.md)
