# Synchronizing UI with game state (missed updates, same-frame overwrites, multi-cause visibility)

> Summary: Principles for keeping the UI correct against game state (held coins, progress, participant list and so on). Treat a notification as a cue to re-read, send the show-UI event first, beat a same-frame "revert" by delaying one frame, and decide multi-cause visibility with an OR in one place.
> Applies to: UEFN v43.00

## Problem / Background
- If a change happens between reading the first value and starting to wait for notifications, it is missed.
- A state notification can arrive before the Widget exists, leaving nowhere to write.
- Another process in the same frame (another receiver) later "reverts" a value or visibility, so your change disappears.
- If several reasons (reasons A, B and C) each show/hide the same element on their own, they undo one another.

## Solution

### 1. A notification is a cue to re-read; re-read the actual value just before waiting
- Do not display the value carried by the notification as is. On receiving it, re-read the authoritative value (the source) and display that.
- Order the loop as "re-read -> display -> wait for the notification", and always re-read right before the wait.
- Stop waiting for notifications with a per-round race. A closed screen does not open even if it receives a notification.

- In the example below, the owner (`coin_source`) holds the value and a "changed" notification, and the screen side (`coin_view`) races against a `Closed` notification with `race`.

(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }

# State owner: holds the value and a "changed" notification (the notification is a cue to re-read and carries no value)
coin_source<public> := class:
    var Coins<public>:int = 0
    Changed<public>:event() = event(){}
    Closed<public>:event() = event(){}

    Add<public>(Amount:int):void =
        set Coins += Amount
        Changed.Signal()

    # Caller: call this when the screen is closed (Watch ends on this signal)
    Close<public>():void =
        Closed.Signal()

CoinMessage<localizes>(Amount:int):message = "Coins: {Amount}"
CoinsNone<localizes>:message = "Coins: 0"

# Screen side: re-read -> display -> wait for the notification. Race it against the closed notification
coin_view<public> := class:
    var Text<public>:message = CoinsNone

    # Caller: spawn this when the screen opens. When Closed arrives, this round ends
    Watch<public>(Source:coin_source)<suspends>:void =
        race:
            Source.Closed.Await()
            loop:
                set Text = CoinMessage(Source.Coins)   # re-read from the owner every time
                Source.Changed.Await()                 # do not use what the notification carries
```

### 2. Order: "show-UI event" -> "state notification"
- First send `show_ui_event` so the Widget is created, then send the state.
- **Put the current state in** the entry event (entered a place, for example). Even if you miss notifications in between, it displays correctly.

### 3. To beat a same-frame "revert", delay one frame
- Example: the exit process restores the standard HUD in the same frame, so hiding it in the same frame can be overwritten depending on processing order. Wait one frame with `Sleep(0.0)` and hide **after re-checking that the target is still valid**.
- Similar technique: do not swap components inside the inventory/equipment notification handler (wait one frame), and read the held count after reward granting (another receiver of the same event) has finished.
- Because it is one frame late, a momentary flash is acceptable.

(type-checked, v44.00)
```verse
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }

# Beat a same-frame "revert": wait one frame, re-check the target, then hide
hud_hider<public> := class:
    var HudVisible<public>:logic = true
    var IsInArea<public>:logic = true   # true while in the area; set to false on leaving

    # Caller: spawn this after the exit processing
    HideAfterFrame<public>(Playspace:fort_playspace, Player:player)<suspends>:void =
        Sleep(0.0)
        if (Playspace.GetPlayers().Find[Player], IsInArea = true):
            set HudVisible = false
```

### 4. Decide multi-cause visibility with an OR in one place
- Collect a flag per cause and decide in `RefreshVisible()`: "hide if any one cause says to hide". Do not call SetVisible directly per cause.
- Count "the number of open UIs" in the base and use it in conditions such as "show the main HUD entry only when other UIs number 0" (6 in [Base Design for Per-Player Widgets](PlayerWidgetLifecycle.md)).

(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }

# Decide multi-cause visibility with an OR in one place
hud_visibility<public> := class:
    var ReasonA<public>:logic = false
    var ReasonB<public>:logic = false
    var ReasonC<public>:logic = false
    var Visible<public>:logic = true

    # Caller: the start/end handlers of each cause. They only rewrite a flag and leave display to RefreshVisible
    SetReasonB<public>(Value:logic):void =
        set ReasonB = Value
        RefreshVisible()

    SetReasonA<public>(Value:logic):void =
        set ReasonA = Value
        RefreshVisible()

    # Hide if any one cause says to hide
    RefreshVisible():void =
        if (ReasonA = true or ReasonB = true or ReasonC = true):
            set Visible = false
        else:
            set Visible = true
```

## Anti-patterns
- Displaying the notification's argument as is; if you drop a notification in between, it stays off forever.
- Sending state first and trying to write to a Widget that does not exist yet.
- Hiding after `Sleep(0.0)` without re-checking (hiding the HUD of someone who has already left the place).

## Related
- [Base Design for Per-Player Widgets](PlayerWidgetLifecycle.md)
- [Decoupling logic from presentation](PresentationDecoupling.md)
